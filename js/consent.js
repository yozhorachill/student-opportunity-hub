// Screen 3: Consent / Privacy

const params = new URLSearchParams(window.location.search);
let profile = params.has("skipped") ? null : SOH.getProfileForReview();

const summary = document.getElementById("shared-summary");
const form = document.getElementById("consent-form");
const personalization = document.getElementById("personalization");
const remember = document.getElementById("remember");
const personalizationDesc = document.getElementById("personalization-desc");
const statusBox = document.getElementById("status");
const saveButton = document.getElementById("save-choices");
const declineButton = document.getElementById("decline");
const deleteWrap = document.getElementById("delete-wrap");
const deleteButton = document.getElementById("delete");

const LABELS = {
  university: "University",
  major: "Major",
  gpa: "GPA",
  english: "English level",
  interests: "Interests",
};

function renderSummary() {
  summary.innerHTML = "";

  if (SOH.isEmptyProfile(profile)) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "You have not shared anything. There is no profile to use.";
    summary.appendChild(empty);
    return;
  }

  const list = document.createElement("dl");
  list.className = "shared";

  Object.keys(LABELS).forEach((key) => {
    let value = profile[key];
    if (Array.isArray(value)) value = value.join(", ");
    if (!value) return;
    if (key === "gpa") value = `${value} of 4.0`;

    const term = document.createElement("dt");
    term.textContent = LABELS[key];
    const desc = document.createElement("dd");
    desc.textContent = value;
    list.append(term, desc);
  });

  summary.appendChild(list);
}

function updateToggles() {
  const hasProfile = !SOH.isEmptyProfile(profile);

  saveButton.disabled = !hasProfile;
  personalization.disabled = !hasProfile;
  if (!hasProfile) {
    personalization.checked = false;
    personalizationDesc.textContent = "Add a profile first. There is nothing to personalize yet.";
  } else {
    personalizationDesc.textContent = "We mark programs that fit you and explain why.";
  }

  remember.disabled = !personalization.checked;
  if (!personalization.checked) remember.checked = false;

  document.querySelectorAll(".toggle").forEach((row) => {
    const input = row.querySelector("input");
    row.querySelector(".toggle__state").textContent = input.checked ? "On" : "Off";
  });

  deleteWrap.hidden = !SOH.hasStoredData();
}

function showStatus(message) {
  statusBox.textContent = message;
  statusBox.hidden = false;
}

function goToDashboard() {
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 900);
}

// Start from the user's previous choice, never from "on" by default
const saved = SOH.getConsent();
personalization.checked = saved.personalization;
remember.checked = saved.remember;

renderSummary();
updateToggles();

personalization.addEventListener("change", updateToggles);
remember.addEventListener("change", updateToggles);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const consent = SOH.saveChoices(
    { personalization: personalization.checked, remember: remember.checked },
    profile
  );
  showStatus(
    consent.personalization
      ? "Choices saved. Recommendations are on."
      : "Choices saved. Recommendations are off, your profile was not kept."
  );
  goToDashboard();
});

declineButton.addEventListener("click", () => {
  SOH.saveChoices({ personalization: false, remember: false }, null);
  personalization.checked = false;
  updateToggles();
  showStatus("Recommendations are off. Your profile was not kept.");
  goToDashboard();
});

deleteButton.addEventListener("click", () => {
  SOH.deleteAll();
  profile = null;
  personalization.checked = false;
  renderSummary();
  updateToggles();
  showStatus("Your profile and choices were deleted from this browser.");
});
