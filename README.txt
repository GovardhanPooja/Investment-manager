INVESTMENTS & EXPENSES MANAGER — FULL PWA PACKAGE

FILES
- index.html: complete investment and expense manager
- manifest.webmanifest: installable PWA configuration
- service-worker.js: offline cache (v4)
- icon.svg: app icon

FEATURES
- Main combined dashboard with total invested, received, pending and Done/Pending counts
- Separate Interest, Forex Investment and Cow Farm dashboards
- Interest records include borrower phone number, amount lent, rate, expected monthly interest, due date, reminder date, received amount and status
- Expected monthly interest and monthly rate update each other when edited
- WhatsApp reminder buttons on Interest records and the Interest reminders list; opens WhatsApp with a prefilled message for user review and sending
- In-app due/overdue reminders and optional browser notifications when permission is granted
- Forex slots allow up to 10 rows; a slot locks when it has exactly 10 rows and all statuses are Done or Received
- Cow Farm and Forex overview/slot tables can be extended
- Add custom investment plans from the left navigation
- Business and personal expense tracking
- JSON backup and restore
- Local browser storage; no account or server database

DEPLOY / UPDATE
Upload all five files directly into the root of the existing GitHub repository and commit changes. Keep GitHub Pages configured for branch main and folder /(root).

IMPORTANT DATA NOTES
- The app keeps the existing localStorage key: invest_expense_manager_v1.
- Before replacing files, export a JSON backup from the existing app.
- Records remain on the same device and browser; they do not automatically sync across devices.
- WhatsApp reminders are not sent automatically. The button opens WhatsApp with a prefilled message; the user must press Send.
- Browser notifications are best-effort and may not run when the app/browser is closed.
- Forex slot locking is a UI protection, not an encryption/security boundary.
