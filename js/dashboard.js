const filters = document.getElementById("filters");
const type = document.getElementById("type");
const country = document.getElementById("country");
const deadline = document.getElementById("deadline");
const list = document.getElementById("opportunity-list");
const count = document.getElementById("result-count");
const personalizationStatus = document.getElementById("personalization-status");

Object.entries(TYPES).forEach(([value, label]) => type.add(new Option(label, value)));
const countries = [...new Set(OPPORTUNITIES.map((program) => program.country))].sort();
countries.forEach((name) => country.add(new Option(name)));

function filterParams() {
  const params = new URLSearchParams();
  [type, country, deadline].forEach((field) => {
    if (field.value) params.set(field.name, field.value);
  });
  return params;
}

function renderCatalog() {
  const programs = OPPORTUNITIES.filter((program) =>
    (!type.value || program.type === type.value) &&
    (!country.value || program.country === country.value) &&
    (!deadline.value || (program.deadline && program.deadline <= deadline.value))
  ).sort((a, b) => (a.deadline || "Undated").localeCompare(b.deadline || "Undated"));
  count.textContent = programs.length
    ? `${programs.length} of ${OPPORTUNITIES.length} programs · Earliest deadline first`
    : "No programs match these filters. Change a filter or clear them to see all programs.";

  const params = filterParams();
  list.innerHTML = programs.map((program) => {
    params.set("id", program.id);
    return `<li class="opportunity-item">
      <div>
        <p class="opportunity-meta">${TYPES[program.type]} · ${program.country}</p>
        <h2><a href="opportunity.html?${params.toString().replaceAll("&", "&amp;")}">${program.title}</a></h2>
        <p>${program.summary}</p>
      </div>
      <p class="opportunity-deadline">
        <span class="small">Application deadline</span>
        <strong>${deadlineMarkup(program)}</strong>
      </p>
    </li>`;
  }).join("");
}

function readFilters() {
  const params = new URLSearchParams(location.search);
  [type, country, deadline].forEach((field) => {
    field.value = params.get(field.name) || "";
    if (field instanceof HTMLSelectElement && field.selectedIndex < 0) field.selectedIndex = 0;
  });
}

function updateFilters() {
  const params = filterParams();
  history.replaceState(null, "", params.size ? `?${params}` : location.pathname);
  renderCatalog();
}

function showCatalog() {
  personalizationStatus.textContent = SOH.getProfile()
    ? "Personalization is on. The catalog shows all programs."
    : "The catalog is available without a profile.";
  readFilters();
  renderCatalog();
}

filters.addEventListener("submit", (event) => event.preventDefault());
filters.addEventListener("change", updateFilters);
filters.addEventListener("reset", (event) => {
  event.preventDefault();
  [type, country, deadline].forEach((field) => { field.value = ""; });
  updateFilters();
});

showCatalog();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) showCatalog();
});
