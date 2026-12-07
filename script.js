const nav = document.getElementById("workshop-nav");
const menuToggle = document.querySelector(".menu-toggle");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

menuToggle.hidden = false;
menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

function showCountdown(countdownId, messageId, dateTime) {
  const start = Date.parse(dateTime);
  if (!Number.isFinite(start)) return;

  const countdown = document.getElementById(countdownId);
  const message = document.getElementById(messageId);
  const units = countdown.querySelectorAll("[data-unit]");

  function update() {
    const secondsLeft = Math.ceil((start - Date.now()) / 1000);
    if (secondsLeft <= 0) {
      countdown.hidden = true;
      message.hidden = false;
      return false;
    }

    const values = [
      Math.floor(secondsLeft / 86400),
      Math.floor(secondsLeft / 3600) % 24,
      Math.floor(secondsLeft / 60) % 60,
      secondsLeft % 60,
    ];
    units.forEach((unit, index) => {
      unit.textContent = String(values[index]).padStart(2, "0");
    });
    countdown.hidden = false;
    message.hidden = true;
    return true;
  }

  if (update()) {
    const timer = window.setInterval(() => {
      if (!update()) window.clearInterval(timer);
    }, 1000);
  }
}

showCountdown("event-countdown", "countdown-message", document.getElementById("event-start").dateTime);
if (websiteData.submissionDeadline) {
  const message = document.getElementById("submission-countdown-message");
  message.textContent = websiteData.submissionDeadline;
  message.hidden = false;
  document.getElementById("submission-countdown").hidden = true;
  showCountdown("submission-countdown", "submission-countdown-message", websiteData.submissionDeadlineIso);
}

for (const [id, label] of [
  ["submission-date", websiteData.submissionDeadline],
  ["notification-date", websiteData.acceptanceNotification],
]) {
  if (label) document.getElementById(id).textContent = label;
}

if (websiteData.submissionUrl) {
  const link = document.getElementById("submission-link");
  link.href = websiteData.submissionUrl;
  link.hidden = false;
  document.getElementById("submission-status").hidden = true;
}

if (programData.schedule.length) {
  const schedule = document.getElementById("schedule-template").content.cloneNode(true);
  const scheduleList = schedule.querySelector("tbody");
  for (const item of programData.schedule) {
    const row = document.createElement("tr");
    if (item.kind === "break") row.classList.add("schedule-break");
    const time = document.createElement("th");
    time.scope = "row";
    time.className = "schedule-time";
    time.textContent = item.time;

    const content = document.createElement("td");
    const title = document.createElement("strong");
    title.textContent = item.title;
    content.append(title);

    if (item.detail) {
      const detail = document.createElement("span");
      detail.textContent = item.detail;
      content.append(detail);
    }

    row.append(time, content);
    scheduleList.append(row);
  }
  document.getElementById("schedule-status").replaceWith(schedule);
}

for (const [section, people] of [["speaker", programData.speakers], ["committee", programData.committee]]) {
  if (!people.length) continue;

  const list = document.getElementById(`${section}-list`);
  for (const person of people) {
    const item = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = person.name;
    const detail = document.createElement("span");
    detail.textContent = person.detail;
    item.append(name, detail);
    list.append(item);
  }
  list.hidden = false;
  document.getElementById(`${section}-status`).hidden = true;
}
