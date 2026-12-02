# Registration endpoint setup

The website's custom registration form sends each team to a Google Apps Script web app. The script writes one row per team to a private Google Sheet.

## Install the script

1. Create or open the Google Sheet that should hold registrations. Keep the spreadsheet private and share it only with the club organisers who need access.
2. In that spreadsheet, choose **Extensions → Apps Script**. This creates a script bound to that sheet.
3. Open `apps-script/Code.gs` in this project, copy its full contents, and replace the contents of `Code.gs` in the Apps Script editor.
4. Save the project. The script creates a `Registrations` tab and its header row the first time a valid form is submitted. Do not edit that header row.
5. In Apps Script, choose **Deploy → New deployment**, select the gear icon, then choose **Web app**.
6. Set **Execute as** to your account. Set **Who has access** to **Anyone** so visitors can submit. If your Google Workspace blocks public web apps, ask the Workspace administrator about an approved option.
7. Choose **Deploy**, approve the requested permissions, and copy the web app URL ending in `/exec`.

The script uses the spreadsheet it is bound to, so you do not need to put the spreadsheet URL or ID in the source code.

## Connect the website

### Local development

1. In the project root (beside `package.json`), copy `.env.example` to a new file named `.env`.
2. Put the deployed web app URL after the equals sign:

   ```env
   VITE_REGISTRATION_ENDPOINT=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
   ```

3. Save `.env`, then stop and restart the Vite dev server. Vite reads environment variables at startup.
4. Submit a test registration and confirm it appears in the `Registrations` tab with a registration ID.

### Vercel

Add `VITE_REGISTRATION_ENDPOINT` with the same `/exec` URL under **Project → Settings → Environment Variables**, for the environments you deploy to. Redeploy after saving the variable.

## Notes

- The endpoint URL is used by the browser and is not a secret. Never make the spreadsheet public or put credentials in the website.
- The web app runs with the deployer's spreadsheet permissions. Anyone with the endpoint can attempt to submit, so only deploy this for the intended registration period and review the sheet regularly.
- The form collects contact details. Keep sheet access limited to organisers and follow the consent statement shown on the registration form.
- If you edit `Code.gs` after deployment, update the deployment to a new version before testing the change.
