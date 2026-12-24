# Pre-Examination Management Dashboard

Form for collecting internal and external question paper setter details, for the Office of the Controller of Examinations.

| File | What it does |
|---|---|
| `index.html` | The form that teachers open, hosted on GitHub Pages |
| `Code.gs` | Google Apps Script that saves each answer in a private Google Sheet |

The page also shows a read-only **Submission status** for each course. It gives only the status and date, never a paper setter's name or contact details.

GitHub holds only the form. Answers go straight to the Google Sheet and are never stored in this repository.

## How it is connected

The form is already connected. `SAVE_URL` in `index.html` is the address of the Apps Script web app in the Pre Exam Google account, which saves to the Sheet **Question Paper Setting - Responses**. The Sheet has two tabs: **Combined data** (one row per course) and **All submissions** (every entry received).

To connect a different Google Sheet:

1. Create a new Google Sheet and open **Extensions > Apps Script**.
2. Replace the code there with `Code.gs`, choose `setup` in the toolbar, press **Run** and allow access.
3. Choose **Deploy > New deployment > Web app**, with *Execute as: Me* and *Who has access: Anyone*.
4. Put the web app address ending in `/exec` in `SAVE_URL` in `index.html`.

If **Extensions > Apps Script** shows "unable to open the file", open the Sheet in a window signed in to one Google account only.

## Turn on GitHub Pages (once)

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. GitHub shows the link to send to teachers.

## Later changes

- **Programmes and courses** are listed in both `index.html` and `Code.gs`. Change both.
- After changing `Code.gs`, paste it into Apps Script again, keep the `SHEET_ID` line that is there now, and choose **Deploy > Manage deployments > Edit > New version**. The address stays the same.

## Privacy

- Do not commit examiner details, downloaded answers or passwords here.
- Share the Google Sheet only with people who may see teachers' contact details.
- The form has no login, so anyone with the link can submit an entry.
