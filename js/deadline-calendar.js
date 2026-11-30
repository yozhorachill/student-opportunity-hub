(() => {
  const input = document.getElementById("deadline");
  const toggle = document.getElementById("calendar-toggle");
  const calendar = document.getElementById("deadline-calendar");
  const field = calendar.closest(".deadline-field");
  const month = document.getElementById("calendar-month");
  const days = document.getElementById("calendar-days");
  const firstDeadline = OPPORTUNITIES.map((program) => program.deadline).filter(Boolean).sort()[0];
  const monthFormat = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const dayFormat = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeZone: "UTC",
  });
  let activeDate;

  function render() {
    month.textContent = monthFormat.format(activeDate);
    days.replaceChildren();

    const cursor = new Date(activeDate);
    cursor.setUTCDate(1);
    const startColumn = (cursor.getUTCDay() + 6) % 7 + 1;
    const displayedMonth = cursor.getUTCMonth();

    while (cursor.getUTCMonth() === displayedMonth) {
      const value = cursor.toISOString().slice(0, 10);
      const day = document.createElement("button");
      day.type = "button";
      day.textContent = cursor.getUTCDate();
      day.dataset.date = value;
      day.tabIndex = cursor.getTime() === activeDate.getTime() ? 0 : -1;
      day.setAttribute("aria-label", dayFormat.format(cursor));
      day.setAttribute("aria-pressed", String(input.value === value));
      if (cursor.getUTCDate() === 1) day.style.gridColumnStart = startColumn;
      days.append(day);
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
  }

  function close(restoreFocus = false) {
    calendar.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggle.focus();
  }

  function choose(value) {
    input.value = value;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    close(true);
  }

  function changeMonth(offset) {
    activeDate.setUTCDate(1);
    activeDate.setUTCMonth(activeDate.getUTCMonth() + offset);
    render();
  }

  toggle.addEventListener("click", () => {
    if (!calendar.hidden) {
      close();
      return;
    }
    activeDate = input.valueAsDate || new Date(firstDeadline || new Date().toISOString().slice(0, 10));
    calendar.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    render();
    days.querySelector('[tabindex="0"]').focus();
  });

  document.getElementById("calendar-prev").addEventListener("click", () => changeMonth(-1));
  document.getElementById("calendar-next").addEventListener("click", () => changeMonth(1));
  document.getElementById("calendar-clear").addEventListener("click", () => choose(""));
  days.addEventListener("click", (event) => {
    const value = event.target.dataset.date;
    if (value) choose(value);
  });

  const dayOffsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
  days.addEventListener("keydown", (event) => {
    const offset = dayOffsets[event.key];
    if (!offset) return;
    event.preventDefault();
    activeDate.setUTCDate(activeDate.getUTCDate() + offset);
    render();
    days.querySelector('[tabindex="0"]').focus();
  });

  field.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !calendar.hidden) {
      event.preventDefault();
      close(true);
    }
  });
  document.addEventListener("focusin", (event) => {
    if (!calendar.hidden && (!field.contains(event.target) || event.target === input)) close();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!calendar.hidden && !field.contains(event.target)) close();
  });
})();
