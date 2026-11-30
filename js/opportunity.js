const params = new URLSearchParams(location.search);
const program = OPPORTUNITIES.find((item) => item.id === params.get("id"));
const back = document.getElementById("back-link");
const title = document.getElementById("opportunity-title");
const description = document.getElementById("opportunity-description");

if (params.get("from") === "recommendations") {
  back.href = "recommendations.html";
  back.textContent = "← Recommendations";
} else {
  params.delete("id");
  back.href = params.size ? `dashboard.html?${params}` : "dashboard.html";
}

function fillList(id, items) {
  const list = document.getElementById(id);
  items.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    list.append(item);
  });
}

if (program) {
  document.title = `${program.title} – Student Opportunity Hub`;
  title.textContent = program.title;
  description.textContent = program.description;
  document.getElementById("opportunity-meta").textContent = `${TYPES[program.type]} · ${program.country}`;

  fillList("requirements", program.requirements);
  fillList("documents", program.documents);

  document.getElementById("application-deadline").innerHTML = deadlineMarkup(program);
  if (program.deadline && program.deadlineNote) {
    const note = document.getElementById("application-deadline-note");
    note.textContent = program.deadlineNote;
    note.hidden = false;
  }

  document.getElementById("program-website").href = program.website;
  document.getElementById("opportunity-details").hidden = false;
} else {
  title.textContent = "Opportunity unavailable";
  description.textContent = "Choose a program from the catalog to see its details.";
}
