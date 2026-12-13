"use strict";
const repo = "areg06/truck-idle-studio";
const columns = ["To do", "In progress", "In review", "Done"];

function lane(issue) {
  if (issue.state === "closed") return 3;
  const labels = issue.labels.map(label => label.name);
  if (labels.includes("In review")) return 2;
  if (labels.includes("In progress")) return 1;
  return 0;
}

function element(tag, className, content) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (content !== undefined) el.textContent = content;
  return el;
}

function render(issues) {
  const groups = columns.map(() => []);
  for (const issue of issues) {
    if (issue.state_reason === "not_planned") continue;
    groups[lane(issue)].push(issue);
  }
  const board = document.getElementById("board");
  board.replaceChildren();
  for (const [index, title] of columns.entries()) {
    const column = element("section", "column");
    const header = element("div", "col-head");
    header.append(element("h3", "", title), element("span", "count", groups[index].length));
    column.append(header);
    for (const task of groups[index]) {
      const card = element("a", "card");
      card.href = "https://github.com/" + repo + "/issues/" + Number(task.number);
      card.append(element("span", "tag", "#" + task.number), element("strong", "", task.title));
      column.append(card);
    }
    if (!groups[index].length) column.append(element("p", "empty", "No tasks"));
    board.append(column);
  }
  const working = groups[1].length + groups[2].length;
  const queued = groups[0].length;
  const current = working ? working + " active" : "Idle";
  document.getElementById("summary").textContent = current + " · " + queued + " queued · " + groups[3].length + " completed";
}

async function load() {
  const source = document.getElementById("source");
  const issues = [];
  try {
    for (let page = 1; ; page++) {
      const url = "https://api.github.com/repos/" + repo + "/issues?state=all&per_page=100&page=" + page;
      const response = await fetch(url, {cache:"no-cache"});
      if (!response.ok) throw new Error("GitHub unavailable");
      const items = await response.json();
      issues.push(...items.filter(item => !item.pull_request));
      if (items.length < 100) break;
    }
    render(issues);
    source.textContent = "Updated from GitHub Issues";
  } catch {
    if (!document.querySelector(".column")) {
      try {
        const snapshot = await fetch("initial.json");
        render((await snapshot.json()).reverse());
      } catch {
        source.textContent = "Board unavailable. Open GitHub to view the issues.";
        return;
      }
    }
    source.textContent = "Showing saved tasks · GitHub updates unavailable";
  }
}
load();
window.addEventListener("focus", load);
