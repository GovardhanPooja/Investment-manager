INVESTMENTS & EXPENSES MANAGER – UPDATE 2

Files: index.html, manifest.webmanifest, service-worker.js, icon.svg, README.txt

NEW FEATURES
- Interest records now include phone number, due date, reminder date, Pending/Received status and amount received.
- The app shows upcoming/overdue interest reminders and provides tap-to-call phone links. Browser notifications are best-effort and are checked when the app is opened; they are not guaranteed while the app is closed because this is a local-only app without a push server.
- Forex slots are limited to 10 rows. The Add row button is hidden after 10 rows. A Forex slot becomes read-only when all 10 rows are marked Done or Received.
- Investment dashboard summaries show invested, received, pending amounts and Done/Pending counts. The summary appears on the main dashboard and at the top of investment pages.
- Existing investment categories and custom plans are retained.

UPDATE
1. Before updating, open the current app and use Backup / Restore > Download backup.
2. Extract this ZIP.
3. Upload all five files directly into the root of your existing GitHub repository, replacing the same-named files.
4. Commit changes and wait for GitHub Pages to deploy.
5. Reopen the existing app URL. If an old version remains, close the app and reopen it; the service worker cache version has been updated.

DATA
The app continues using the existing localStorage key (invest_expense_manager_v1) to preserve records in the same browser/device. Do not clear browser site data. Data remains local to each device; use the app backup to move it.
