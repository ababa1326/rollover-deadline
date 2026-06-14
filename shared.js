// Shared date helpers for the deadline-reminder family. Identical across all extensions.

// Parse "YYYY-MM-DD" as a LOCAL date at midnight (avoids the UTC off-by-one of new Date(str)).
function parseISODate(iso) {
  var parts = String(iso).split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

// Resolve an item's effective target date. For "yearly" recurrence, roll forward to the
// next occurrence on/after today; for "none", return the stored date as-is (may be in the past).
function targetDate(item) {
  var date = parseISODate(item.date);

  // Some deadlines are computed from a known event date the user enters (e.g. a missed
  // due date + 30 days, or a distribution date + 60 days).
  var offset = DEADLINE_CONFIG.offsetDays || 0;
  if (offset) {
    date = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
  }

  if (DEADLINE_CONFIG.recurrence === "yearly") {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    while (date < today) {
      date = new Date(date.getFullYear() + 1, date.getMonth(), date.getDate());
    }
  }
  return date;
}

// Whole days from today (local midnight) to the given date. Negative once the date has passed.
function daysUntil(date) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((date - today) / 86400000);
}

var MONTH_ABBR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(date) {
  return MONTH_ABBR[date.getMonth()] + " " + date.getDate() + ", " + date.getFullYear();
}
