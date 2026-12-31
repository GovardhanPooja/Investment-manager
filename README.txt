FINANCE MANAGER - MOBILE APP PACKAGE

1) UPLOAD (one time, free)
   - Go to https://app.netlify.com/drop
   - Drag this whole folder (the unzipped "finance-manager-app" folder) onto the page.
   - You get an https link. Keep it private.

2) INSTALL ON YOUR PHONE
   Android (Chrome): open the link > menu (three dots) > "Install app" / "Add to Home screen".
   iPhone (Safari only): open the link > Share button > "Add to Home Screen" > Add.

3) IMPORTANT
   - Always open the app from the home-screen icon after installing.
   - On iPhone the installed app has its own storage, separate from Safari. Restore your
     backup inside the installed app.
   - Data is saved on each device only. To move data: Reports & Tools > Backup all data
     on one device, then Restore backup on the other.
   - Take a backup regularly. Clearing browser data or deleting the app erases records.
   - To update the app later, upload the new folder to the same Netlify site.

NEW IN THIS VERSION
   - Password lock: you create a password the first time you open the app. Save the recovery key it shows.
     Use "Lock app" or "Change password" under More (phone) or in the left menu (computer).
     The app locks again after 2 minutes in the background.
   - Phone Back button: closes an open window first, then returns to Overview, then leaves the app.
   - If you were stuck on an old version: upload service-worker.js too (it clears the old saved copy).

DESIGN (this version)
   - Emerald and champagne-gold colours, hero banners on the investment pages, and card layouts for
     Forex slots, Cow Farm plans and people. Monthly share is calculated automatically; type an amount
     when adding or editing a person to override it.
   - GitHub tip: the main file must be named index.html (all lowercase).

DUE REMINDERS
   - Reports & Tools shows a "Due reminders" list. A popup opens the first time you open the app each day
     if something is overdue, due today or due within your reminder window (default: 1 day before).
   - Open "Reminder settings" (Reports & Tools, More menu, or left menu) to choose the reminder time, turn on
     phone notifications and save your WhatsApp number for the "Send due list to my WhatsApp" button.
   - It covers Forex payouts, Cow Farm returns, Interest (needs the reminder day on the person), loan EMIs
     and loan interest.
   - Installed Android app: the phone can also check about twice a day while the app is closed.
     iPhone: reminders show when you open the app. A website app cannot send SMS/WhatsApp automatically.
   - Upload sw.js as well as index.html (reminders use the new sw.js).
   - The Due reminders card shows a short summary; press View to see every item and Hide to close it.
