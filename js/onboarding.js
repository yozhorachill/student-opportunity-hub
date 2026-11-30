// Screen 2: Onboarding / Profile

const form = document.getElementById("profile-form");
const gpaInput = document.getElementById("gpa");
const gpaError = document.getElementById("gpa-error");
const skipButton = document.getElementById("skip");

// If the user comes back to edit, fill in what they entered before
const existing = SOH.getProfileForReview();
if (existing) {
  form.university.value = existing.university || "";
  form.major.value = existing.major || "";
  form.gpa.value = existing.gpa || "";
  form.english.value = existing.english || "";
  (existing.interests || []).forEach((value) => {
    const box = form.querySelector(`input[name="interests"][value="${value}"]`);
    if (box) box.checked = true;
  });
}

function validateGpa() {
  const raw = gpaInput.value.trim().replace(",", ".");
  if (raw === "") {
    showGpaError("");
    return true;
  }
  const value = Number(raw);
  if (Number.isNaN(value) || value < 0 || value > 4) {
    showGpaError("Enter a GPA between 0 and 4.0, or leave the field empty.");
    return false;
  }
  showGpaError("");
  return true;
}

function showGpaError(message) {
  gpaError.textContent = message;
  gpaError.hidden = message === "";
  gpaInput.setAttribute("aria-invalid", message ? "true" : "false");
}

function collectProfile() {
  const gpa = gpaInput.value.trim().replace(",", ".");
  return {
    university: form.university.value.trim(),
    major: form.major.value.trim(),
    gpa: gpa === "" ? "" : Number(gpa).toFixed(2),
    english: form.english.value,
    interests: [...form.querySelectorAll('input[name="interests"]:checked')].map((b) => b.value),
  };
}

gpaInput.addEventListener("blur", validateGpa);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateGpa()) {
    gpaInput.focus();
    return;
  }
  SOH.saveDraft(collectProfile());
  window.location.href = "consent.html";
});

skipButton.addEventListener("click", () => {
  SOH.clearDraft();
  window.location.href = "consent.html?skipped=1";
});
