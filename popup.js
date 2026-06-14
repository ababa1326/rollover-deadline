(function () {
  "use strict";

  var cfg = DEADLINE_CONFIG;

  var listEl = document.getElementById("item-list");
  var emptyEl = document.getElementById("empty-state");
  var formEl = document.getElementById("add-form");
  var nameEl = document.getElementById("item-name");
  var dateEl = document.getElementById("due-date");
  var errorEl = document.getElementById("form-error");
  var items = [];

  // Apply per-extension branding/theme.
  function applyConfig() {
    var rootStyle = document.documentElement.style;
    rootStyle.setProperty("--accent", cfg.accent);
    rootStyle.setProperty("--accent-soft", cfg.accentSoft);

    document.getElementById("brand-pre").textContent = cfg.brandPre;
    document.getElementById("brand-strong").textContent = cfg.brandStrong;
    emptyEl.textContent = cfg.emptyText;
    document.getElementById("footer-line").textContent = cfg.footerLine;

    var link = document.getElementById("site-link");
    link.textContent = cfg.siteLabel;
    link.href = cfg.siteUrl;

    nameEl.placeholder = cfg.namePlaceholder;
    nameEl.setAttribute("aria-label", cfg.nameAriaLabel);
    dateEl.setAttribute("aria-label", cfg.dateAriaLabel);
  }

  function saveItems() {
    return chrome.storage.sync.set({ items: items });
  }

  function requestRefresh() {
    chrome.runtime.sendMessage({ type: "refresh" });
  }

  function removeItem(index) {
    items.splice(index, 1);
    saveItems().then(function () {
      render();
      requestRefresh();
    });
  }

  function createItemRow(item, index) {
    var remaining = daysUntil(targetDate(item));
    var passed = remaining < 0;

    var row = document.createElement("div");
    var copy = document.createElement("div");
    var name = document.createElement("div");
    var date = document.createElement("div");
    var badge = document.createElement("span");
    var remove = document.createElement("button");

    row.className = "item-row";
    copy.className = "item-copy";
    name.className = "item-name";
    date.className = "item-date";
    badge.className = "badge" + (passed ? " passed" : remaining <= 3 ? " soon" : "");
    remove.className = "remove";

    name.textContent = item.name;
    date.textContent = cfg.dateLabel + " " + formatDate(targetDate(item));
    badge.textContent = passed ? "passed" : remaining + "d";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove " + item.name);
    remove.addEventListener("click", function () {
      removeItem(index);
    });

    copy.appendChild(name);
    copy.appendChild(date);
    row.appendChild(copy);
    row.appendChild(badge);
    row.appendChild(remove);
    return row;
  }

  function render() {
    listEl.replaceChildren();
    emptyEl.hidden = items.length > 0;
    items.forEach(function (item, index) {
      listEl.appendChild(createItemRow(item, index));
    });
  }

  formEl.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = nameEl.value.trim();
    var dateValue = dateEl.value;

    if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
      errorEl.textContent = "Enter a name and pick a date.";
      return;
    }

    errorEl.textContent = "";
    items.push({ name: name, date: dateValue });
    saveItems().then(function () {
      formEl.reset();
      nameEl.focus();
      render();
      requestRefresh();
    });
  });

  applyConfig();

  chrome.storage.sync.get({ items: [] }).then(function (result) {
    items = Array.isArray(result.items) ? result.items : [];
    render();
  });
})();
