const intro = document.getElementById("recommendation-intro");
const list = document.getElementById("recommendation-list");
const editLink = document.querySelector('#recommendation-actions a[href="onboarding.html"]');
const englishLevels = ["A2", "B1", "B2", "C1", "C2"];

function compareProgram(program, profile) {
  const interests = profile.interests || [];
  const university = profile.university?.trim().toLowerCase();
  const matchesUniversity = program.universities?.some((name) => name.toLowerCase() === university);
  const differentUniversity = program.universities && university && !matchesUniversity;
  const gpa = profile.gpa == null || profile.gpa === "" ? null : Number(profile.gpa);
  const major = profile.major?.trim().toLowerCase();
  const english = englishLevels.indexOf(profile.english);
  const matchedInterests = [TYPES[program.type], ...program.fields].filter((item) => interests.includes(item));
  const reasons = [];

  if (matchedInterests.length) reasons.push(`Matches your interests in ${matchedInterests.join(", ")}.`);
  if (program.majors.includes(major)) reasons.push("Related to your major.");

  if (matchesUniversity) {
    reasons.push("Offered through your university.");
  }

  const requirements = [];
  if (program.gpa !== undefined) {
    requirements.push({
      label: `GPA compared with the ${program.gpa.toFixed(1)} minimum`,
      met: gpa === null ? null : gpa >= program.gpa,
    });
  }
  if (program.english) {
    requirements.push({
      label: `English level compared with ${program.english}`,
      met: english === -1 ? null : english >= englishLevels.indexOf(program.english),
    });
  }
  const met = requirements.filter((item) => item.met === true).length;
  const gaps = requirements.filter((item) => item.met === false).length;
  return { program, reasons, requirements, met, gaps, differentUniversity };
}

function showRecommendations() {
  const profile = SOH.getProfile();
  editLink.textContent = profile ? "Edit profile" : "Set up a profile";
  list.replaceChildren();

  if (!profile) {
    intro.textContent = "Recommendations need a profile and permission to use it. You can browse every program in the catalog.";
    return;
  }

  const matches = OPPORTUNITIES.map((program) => compareProgram(program, profile))
    .filter(({ reasons, met, gaps, differentUniversity }) => !differentUniversity && (reasons.length || (met > 0 && gaps === 0)))
    .sort((a, b) => b.reasons.length - a.reasons.length || a.gaps - b.gaps || b.met - a.met);

  if (!matches.length) {
    intro.textContent = "There are no matches for the details you shared. You can edit your profile or browse all opportunities.";
    return;
  }

  intro.textContent = "Matches use the details you shared. Programs matching your interests and major appear first. GPA and English comparisons use the values you entered. Confirm eligibility with the organizer.";

  list.innerHTML = matches.map(({ program, reasons, requirements }) => `
    <li class="opportunity-item opportunity-item--recommendation">
      <div>
        <p class="opportunity-meta">${TYPES[program.type]} · ${program.country}</p>
        <h2><a href="opportunity.html?id=${program.id}&amp;from=recommendations">${program.title}</a></h2>
        <p>${reasons.length ? reasons.join(" ") : "Your profile meets the published benchmark shown here."}</p>
        <p class="small">Application deadline · ${deadlineMarkup(program)}</p>
      </div>
      <ul class="requirement-list" aria-label="How your profile compares with the requirements">
        ${requirements.map(({ label, met }) => `
          <li><span class="requirement-state" data-met="${met}">${met === null ? "Unknown" : met ? "Met" : "Below target"}</span> <span>${label}</span></li>
        `).join("")}
        <li><span class="requirement-state">Check</span> <span>${requirements.length ? "Other eligibility requirements" : "Eligibility requirements"} on the program page</span></li>
      </ul>
    </li>`).join("");
}

showRecommendations();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) showRecommendations();
});
