# Web Store listing — paste-ready fields

**Upload file:** `store\rollover-deadline-v0.1.0.zip`
**Screenshot:** `store\store-shot.png` (1280×800)
**Category:** Tools (or Workflow & Planning)
**Language:** English (United States)

## Title

Rollover Deadline — 60-Day IRA/401k

## Summary

Track the 60-day deadline to redeposit an IRA or 401k distribution before it becomes taxable. Enter the distribution date; the extension counts down. Private, local, no account.

## Description (detailed)
```
An indirect IRA or 401k rollover has a strict 60-day deadline — and missing it can
make the distribution taxable, plus trigger a possible early-withdrawal penalty.

Rollover Deadline keeps the redeposit date in front of you:

• Add the date you received each distribution (just an account or plan nickname and
  a date — never an account number or login)
• The toolbar badge counts down the days to the 60-day redeposit deadline
• Get notifications 30, 14, 5, and 1 days before the deadline — time to redeposit the
  full distribution into an eligible retirement account before day 60

Miss the 60-day window and the distribution is generally taxed — and penalized if you're under 59½.

Private by design: no account, no server, no tracking. Everything you enter stays in
your browser (synced between your own devices by Chrome itself).

Want the full picture? The free guide at https://ababa1326.github.io/rolloverwindow/
walks through the 60-day rollover rule and how to avoid the tax and penalty hit.
```

## Single-Purpose Justification

Rollover Deadline has one purpose: track user-entered IRA or 401k distribution dates,
calculate each 60-day redeposit deadline, and remind the user before it arrives.

## Permission Justifications

### storage

Saves the account or plan nicknames and distribution dates the user enters, in
`chrome.storage.sync` so they follow the user across their own signed-in Chrome
instances. No stored data is used for analytics or tracking.

### alarms

Runs a once-daily check to refresh the toolbar countdown badge and decide whether a
reminder notification is due.

### notifications

Shows the heads-up notifications (30, 14, 5, and 1 days before a 60-day rollover
deadline).

## Privacy Disclosures

Rollover Deadline does not collect, transmit, sell, or share personal data, browsing
history, website content, or usage data. There is no analytics, telemetry, advertising,
or tracking. All data stays in `chrome.storage.sync`. (Check "none of the above" / no
data collected.)

**Privacy policy URL:** https://github.com/ababa1326/rollover-deadline/blob/main/PRIVACY.md

## Distribution
- Visibility: Public
- Regions: all
