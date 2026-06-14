# Rollover Deadline

A tiny, private Chrome extension (Manifest V3) that tracks the **60-day redeposit deadline**
for an IRA or 401k distribution and reminds you before the window closes — so you can avoid
the distribution generally becoming taxable, plus a possible early-withdrawal penalty.

- Add an account or plan nickname + its distribution date
- Toolbar badge counts down to the 60-day deadline
- Notifications at 30, 14, 5, and 1 days out
- 100% local — `chrome.storage.sync`, no account, no server, no tracking

Part of the money-deadline tools family. Full guide: https://ababa1326.github.io/rolloverwindow/

## Files

| File | Role |
|------|------|
| `manifest.json` | MV3 manifest |
| `config.js` | Per-extension copy/theme/lead-times (the only file that differs across the family) |
| `shared.js` | Date helpers (`parseISODate`, `targetDate`, `daysUntil`, `formatDate`) |
| `sw.js` | Service worker: badge countdown + daily reminder check |
| `popup.js` / `popup.html` | The add/list UI |

## Privacy

See [PRIVACY.md](PRIVACY.md). No data leaves your browser.
