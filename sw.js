importScripts("config.js", "shared.js");

function getItems() {
  return chrome.storage.sync.get({ items: [] }).then(function (result) {
    return Array.isArray(result.items) ? result.items : [];
  });
}

// Days-until for each item, keeping only deadlines that have not passed.
function upcomingDays(items) {
  return items
    .map(function (item) { return daysUntil(targetDate(item)); })
    .filter(function (days) { return days >= 0; });
}

function refreshBadge() {
  return getItems().then(function (items) {
    var days = upcomingDays(items);
    if (days.length === 0) {
      return chrome.action.setBadgeText({ text: "" });
    }

    var minimum = Math.min.apply(null, days);

    return Promise.all([
      chrome.action.setBadgeText({ text: String(minimum) }),
      chrome.action.setBadgeBackgroundColor({
        color: minimum <= DEADLINE_CONFIG.badgeWarnThreshold ? "#c4622d" : "#1f6b4f"
      })
    ]);
  });
}

function dateKey(date) {
  function pad(value) {
    return value < 10 ? "0" + value : String(value);
  }
  return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate());
}

function fillTemplate(template, name, days) {
  return String(template).replace(/\{name\}/g, name).replace(/\{days\}/g, days);
}

function dailyCheck() {
  return getItems().then(function (items) {
    var todayKey = dateKey(new Date());
    var notifications = [];

    items.forEach(function (item) {
      var days = daysUntil(targetDate(item));
      if (DEADLINE_CONFIG.leadDays.indexOf(days) !== -1) {
        notifications.push(
          chrome.notifications.create("due-" + item.name + "-" + todayKey, {
            type: "basic",
            title: fillTemplate(DEADLINE_CONFIG.notifTitle, item.name, days),
            message: DEADLINE_CONFIG.notifBody,
            iconUrl: "icons/icon128.png"
          })
        );
      }
    });

    return Promise.all([refreshBadge()].concat(notifications));
  });
}

function startDailyAlarm() {
  refreshBadge();
  chrome.alarms.create("daily", { periodInMinutes: 1440 });
}

chrome.runtime.onInstalled.addListener(startDailyAlarm);
chrome.runtime.onStartup.addListener(startDailyAlarm);

chrome.alarms.onAlarm.addListener(function (alarm) {
  if (alarm.name === "daily") dailyCheck();
});

chrome.runtime.onMessage.addListener(function (message) {
  if (message && message.type === "refresh") refreshBadge();
});

chrome.storage.onChanged.addListener(function (changes, areaName) {
  if (areaName === "sync" && changes.items) refreshBadge();
});
