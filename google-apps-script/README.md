# Google Sheets + Apps Script Setup for `/rotarystory`

Follow these steps once to connect the **Rotary Story** registration form directly to your Google Sheet:

1. **Create a Google Sheet** (for example: `Rotary Story — First Batch Registrations`).
2. In the Google Sheet menu, click **Extensions → Apps Script**.
3. Delete any default `myFunction` code in `Code.gs` and paste the entire contents of [`Code.gs`](./Code.gs).
4. Click **Save** (`Ctrl+S`).
5. Click **Deploy → New deployment**:
   - Click the gear icon next to *Select type* and choose **Web app**.
   - **Description:** `Rotary Story Registration Handler`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. Click **Deploy**, authorize permissions for your Google account when prompted, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
7. Add that URL to your Cloudflare Pages environment variables (and `.env.local` for local testing):
   ```env
   NEXT_PUBLIC_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
8. Rebuild (`npm run build`) or redeploy on Cloudflare Pages.

Submissions will automatically populate two tabs in your Google Sheet:
- **`Registrations`** — Full registration entries (`Full Name`, `Rotary Club`, `WhatsApp`, `Email`, `UTR`, `Paid Status`, `Commitments Confirmed`)
- **`Inquiries`** — Entries from `"I'd like to know more before registering"`
