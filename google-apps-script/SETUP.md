# Set up the free audit form (about 2 minutes)

This makes the website's "Get a free audit" form save each request to your Google Sheet
and email it to tarunendraparihar2005@gmail.com. Free, no Zapier needed.

1. Open the sheet "broskill Audit Requests":
   https://docs.google.com/spreadsheets/d/1WOiiBqfr1aB8GHvIO2J7gF1Zeqqm9mBV5jpwHDfquxA/edit
2. In the top menu, click **Extensions > Apps Script**.
3. Delete everything in the code box, paste in all of `audit-form.gs`, and click **Save** (the disk icon).
4. Click **Deploy > New deployment**.
   - Click the gear next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**.
5. Google asks for permission. Click **Authorize access**, pick your account.
   If you see "Google hasn't verified this app", click **Advanced > Go to (project name)**,
   then **Allow**. It's your own script, so this is safe.
6. Copy the **Web app URL** (it ends in `/exec`).
7. Paste it into `src/data.js` as `auditEndpoint`, or send it to Claude to do it.

Check it works: open the Web app URL in your browser. It should say "broskill audit form is live".

If you change the script later, use **Deploy > Manage deployments > Edit > New version**
so the same URL keeps working.
