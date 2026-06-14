// Per-extension configuration. Only this file + manifest.json + icons differ across the family.
(function (root) {
  "use strict";
  root.DEADLINE_CONFIG = {
    brandPre: "Rollover",
    brandStrong: "Deadline",

    accent: "#6b4fa3",
    accentSoft: "#e8e1f3",

    namePlaceholder: "Account or plan",
    nameAriaLabel: "Account or plan name",
    dateAriaLabel: "Distribution date",

    dateLabel: "redeposit by",

    recurrence: "none",
    offsetDays: 60,

    leadDays: [30, 14, 5, 1],
    badgeWarnThreshold: 30,

    notifTitle: "{name}: 60-day rollover deadline in {days} days",
    notifBody: "Redeposit the full distribution into an eligible retirement account before day 60, or it's generally taxed — plus a possible early-withdrawal penalty.",

    emptyText: "Add the date you received a distribution to track the 60-day rollover deadline.",
    footerLine: "Miss the 60-day window and the distribution is generally taxed — and penalized if you're under 59½.",
    siteUrl: "https://ababa1326.github.io/rolloverwindow/",
    siteLabel: "Full guide → RolloverWindow"
  };
})(typeof self !== "undefined" ? self : this);
