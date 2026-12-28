# Universal Agent Prompt: Connect Any Website Form to Google Sheets + Gmail (Apps Script)

Drop this file into any website project and tell your AI assistant:
> **"Read `GOOGLE_SHEETS_FORM_AGENT_GUIDE.md` and follow every step to connect my website's form to Google Sheets and Gmail."**

---

## Agent Instructions (Follow Strictly in Order)

### Phase 1: Inspect the Project & Locate Forms
1. Inspect the project structure (`package.json`, `src/`, `app/`, `pages/`, `components/`, or `index.html`) to identify:
   - Framework / build tool (e.g., Vite + React, Next.js App/Pages Router, CRA, Vue, Astro, or plain HTML/JS).
   - Environment variable convention (`VITE_*` for Vite, `NEXT_PUBLIC_*` for Next.js, `REACT_APP_*` for CRA, or a JS config constant for plain HTML).
2. Search the entire codebase for `<form`, `onSubmit`, `handleSubmit`, `mailto:`, or contact/enquiry sections.
3. List every form found, its file path, and its exact input fields (e.g., `name`, `email`, `phone`, `company`, `service`, `budget`, `message`, etc.).
4. Check whether the form is already wired for a Google Apps Script `POST` request (`URLSearchParams` or `FormData` with `mode: 'no-cors'`).

---

### Phase 2: Upgrade the Form for Google Apps Script
If the form currently uses `mailto:`, has no submit handler, or uses `application/json` (which triggers CORS preflight errors on Google Apps Script):
1. Preserve the existing UI design, layout, CSS classes, and validation rules completely.
2. Read the Apps Script URL from the framework's environment variable (e.g., `import.meta.env.VITE_APPS_SCRIPT_URL` or `process.env.NEXT_PUBLIC_APPS_SCRIPT_URL`).
3. Implement an `async` submit handler that:
   - Prevents default form submission and prevents duplicate submits while `isSubmitting` is `true`.
   - Runs client-side field validation first.
   - Sends a `POST` request using `URLSearchParams` (or `FormData`) with `mode: 'no-cors'` — **do NOT set `Content-Type: application/json`**, so the browser treats it as a simple request and avoids Google Apps Script CORS preflight blocks.
   - Shows a clear loading state on the submit button (`Sending…` / disabled state).
   - On completion, resets all form fields and displays an accessible status confirmation message (`role="status"`).
   - On error (or if the URL is not configured yet), displays a helpful fallback message or `mailto:` fallback.

---

### Phase 3: Generate Custom Google Sheet Headers & Apps Script (`Code.gs`)
Generate a custom **Row 1 Header list** and a complete **`Code.gs`** tailored to the **exact fields** discovered in Phase 1 (do not use generic placeholder fields if the project has custom ones):

1. **Row 1 Headers (`A1`, `B1`, ...):** `Timestamp` followed by every discovered form field.
2. **Custom `Code.gs` Template (adapt `params.*` and `appendRow([...])` to match the project's exact fields):**
   ```javascript
   // 1. Primary receiver Gmail address
   const NOTIFY_EMAIL = 'your-email@gmail.com';

   // 2. Optional: Backup Apps Script Web App URLs (deployed on other Gmail accounts)
   // Used automatically if this account's 100/day free Gmail quota reaches 0.
   const BACKUP_MAILER_URLS = [
     // 'https://script.google.com/macros/s/BACKUP_SCRIPT_ID_1/exec',
   ];

   function doPost(e) {
     try {
       const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
       const params = e.parameter || {};
       const timestamp = new Date();

       // If triggered as a mail-only backup relay, skip writing a duplicate row
       if (params.mode === 'mail_only') {
         MailApp.sendEmail({
           to: NOTIFY_EMAIL,
           replyTo: params.email || NOTIFY_EMAIL,
           subject: params.subject || 'New Form Submission',
           body: params.body || '',
         });
         return jsonResponse({ status: 'ok', relayed: true });
       }

       // Map exact project fields here
       const name = (params.name || '').trim();
       const email = (params.email || '').trim();
       const message = (params.message || '').trim();

       // Append new row to the active Google Sheet
       sheet.appendRow([timestamp, name, email, message]);

       const subject = `New Website Enquiry — ${name || 'Visitor'}`;
       const body = [
         'New form submission received:',
         '',
         `Timestamp: ${Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'dd MMM yyyy, hh:mm a')}`,
         `Name: ${name}`,
         `Email: ${email}`,
         '',
         'Message:',
         message,
       ].join('\n');

       // Send via primary account if quota remains, else failover to backup scripts
       if (MailApp.getRemainingDailyQuota() > 0) {
         MailApp.sendEmail({
           to: NOTIFY_EMAIL,
           replyTo: email || NOTIFY_EMAIL,
           subject: subject,
           body: body,
         });
       } else {
         for (var i = 0; i < BACKUP_MAILER_URLS.length; i++) {
           try {
             var res = UrlFetchApp.fetch(BACKUP_MAILER_URLS[i], {
               method: 'post',
               payload: {
                 mode: 'mail_only',
                 email: email,
                 subject: subject,
                 body: body,
               },
               muteHttpExceptions: true,
             });
             if (res.getResponseCode() === 200) break;
           } catch (relayErr) {}
         }
       }

       return jsonResponse({ status: 'ok' });
     } catch (err) {
       return jsonResponse({ status: 'error', message: err.toString() });
     }
   }

   function jsonResponse(obj) {
     return ContentService
       .createTextOutput(JSON.stringify(obj))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```

---

### Phase 4: Guide the User Step-by-Step & Pause for Their Web App URL
Present clear, easy-to-follow instructions to the user and **wait for them to paste their `/exec` URL**:
1. Open [sheets.new](https://sheets.new) and create a Google Sheet.
2. Add the exact Row 1 column headers generated in Phase 3.
3. Open **Extensions → Apps Script**, paste the generated `Code.gs`, replace `NOTIFY_EMAIL` with their Gmail, and save (`Ctrl + S`).
4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Click **Deploy**, authorize permissions (**Advanced → Go to ... → Allow** if prompted), and paste the **Web app URL** (`https://script.google.com/macros/s/.../exec`) back into the chat.

---

### Phase 5: Save `.env` & Verify Working Setup
Once the user provides the Web App URL:
1. Create or update `.env` in the project root with the correct framework key (e.g., `VITE_APPS_SCRIPT_URL=...` or `NEXT_PUBLIC_APPS_SCRIPT_URL=...`).
2. If the project is a static site / single-page app without server-side `.env` injection on the user's host, also ensure the URL is safely wired or documented so production builds pick it up cleanly.
3. Run the project's build/typecheck command (if available) to confirm zero build or syntax errors.

---

### Phase 6: Final Check & Optional Commit Prompt (Strict Rule)
- **Do NOT require Git or GitHub.** The workflow must work completely whether the project is a Git repository or just a local folder.
- **Do NOT automatically commit or push to GitHub.**
- Once everything is wired and verified working, **ask the user at the very end**:
  > *"Your form is connected and verified. Would you like me to commit these changes (if this project is already a Git repository)?"*
- Only if the user confirms and the project is already initialized with Git, commit cleanly according to their request.
