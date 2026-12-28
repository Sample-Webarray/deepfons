# Google Sheets + Gmail Apps Script Setup Guide

Follow these steps to connect your Deepfons Contact Form directly to a **Google Sheet** and receive an instant **Gmail notification** for every submission.

---

## Step 1: Create Your Google Sheet
1. Go to [sheets.new](https://sheets.new) to create a new Google Sheet.
2. Name the sheet (for example: `Deepfons Enquiries`).
3. In **Row 1** (`A1` to `G1`), add these exact column headers:
   - `A1`: `Timestamp`
   - `B1`: `Name`
   - `C1`: `Work Email`
   - `D1`: `Company`
   - `E1`: `Service`
   - `F1`: `Budget`
   - `G1`: `Project Details`

---

## Step 2: Add the Google Apps Script
1. In your Google Sheet, click **Extensions → Apps Script**.
2. Delete any default code inside `Code.gs` and paste the code below.
3. Replace `'your-email@gmail.com'` with your actual Gmail address (`xyz@gmail.com`), then click **Save** (`Ctrl + S`).

```javascript
// Replace with the Gmail address where you want enquiry notifications
const NOTIFY_EMAIL = 'your-email@gmail.com';

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const params = e.parameter || {};

    const timestamp = new Date();
    const name = (params.name || '').trim();
    const email = (params.email || '').trim();
    const company = (params.company || 'Not specified').trim();
    const service = (params.service || 'Not specified').trim();
    const budget = (params.budget || 'Not specified').trim();
    const details = (params.details || '').trim();

    // 1. Append new row to Google Sheet
    sheet.appendRow([timestamp, name, email, company, service, budget, details]);

    // 2. Send notification email to your Gmail
    if (NOTIFY_EMAIL) {
      const subject = `New Deepfons Enquiry — ${name} (${service})`;
      const body = [
        'You received a new project enquiry from deepfons.studio:',
        '',
        `Timestamp: ${Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'dd MMM yyyy, hh:mm a')}`,
        `Name: ${name}`,
        `Work Email: ${email}`,
        `Company: ${company}`,
        `Service: ${service}`,
        `Budget Range: ${budget}`,
        '',
        'Project Details:',
        details,
      ].join('\n');

      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: email || NOTIFY_EMAIL,
        subject: subject,
        body: body,
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

---

## Step 3: Deploy as Web App
1. In Apps Script, click **Deploy → New deployment** (top right).
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Fill in:
   - **Description**: `Deepfons Contact Form`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` *(important so website visitors can submit without logging in)*
4. Click **Deploy**.
5. Google will ask you to **Authorize access**:
   - Choose your Google account.
   - If you see *"Google hasn't verified this app"*, click **Advanced → Go to [Project Name] (unsafe) → Allow**.
6. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Step 4: Connect to the Website
Paste that copied **Web app URL** to me here (or add `VITE_APPS_SCRIPT_URL=your-url` in `.env`), and I will connect it and deploy the final build to GitHub Pages.
