# Pre-Examination Management Dashboard

Form for collecting internal and external question paper setter details, for the Office of the Controller of Examinations.

| File | What it does |
|---|---|
| `index.html` | The form that teachers open, hosted on GitHub Pages |
| `Code.gs` | Google Apps Script that saves each answer in a private Google Sheet |

GitHub holds only the form. Answers go straight to the Google Sheet and are never stored in this repository.

## Connect the Google Sheet (once)

The Sheet **Question Paper Setting - Responses** is already in the examination office's Drive folder, with two tabs: **Combined data** (one row per course) and **All submissions** (every entry received).

1. Open that Sheet and choose **Extensions > Apps Script**.
2. Replace the code there with `Code.gs` and save.
3. Choose **Deploy > New deployment > Web app**, with *Execute as: Me* and *Who has access: Anyone*. Allow access when asked.
4. Copy the web app address ending in `/exec`. Opening it should show "The form is connected."
5. In `index.html`, find `const SAVE_URL='';` and paste the address between the quotes.

To start with a different, empty Google Sheet, do the same there and run `setup` once before step 3.

## Turn on GitHub Pages (once)

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. GitHub shows the link to send to teachers.

## Later changes

- **Programmes and courses** are listed in both `index.html` and `Code.gs`. Change both.
- After changing `Code.gs`, paste it into Apps Script again and choose **Deploy > Manage deployments > Edit > New version**. The address stays the same.

## Privacy

- Do not commit examiner details, downloaded answers or passwords here.
- Share the Google Sheet only with people who may see teachers' contact details.
- The form has no login, so anyone with the link can submit an entry.
