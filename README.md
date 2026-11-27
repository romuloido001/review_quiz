# Science 7 Quiz with Google Sheets Leaderboard

Static quiz (HTML/CSS/JS) for GitHub Pages. 51 questions from the Grade 7 Second Term exam, timer, answer review, and a class leaderboard stored in a Google Sheet (best score per student, ties broken by time, filter by section).

## 1. Create the Google Sheet backend (~5 minutes)
1. Create a new Google Sheet (name it e.g. "Science 7 Quiz Scores").
2. Open **Extensions > Apps Script**, delete the sample code, and paste the contents of `apps-script/Code.gs`. Save.
3. Click **Deploy > New deployment > type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click Deploy, authorize when asked, and copy the **Web app URL** (ends with `/exec`).
5. In `index.html`, paste it into `const SHEET_URL = "";` and save.

A `Scores` tab is created automatically on the first submission. Each quiz result is a new row you can sort, chart or export.

If you edit `Code.gs` later, use **Deploy > Manage deployments > Edit > New version** so the same URL keeps working.

## 2. Publish on GitHub Pages
1. Create a GitHub repository and upload `index.html`, `questions.js` and `README.md` (the `apps-script` folder is optional).
2. **Settings > Pages > Deploy from a branch**, select `main` and `/ (root)`, Save.
3. Your quiz is live at `https://<username>.github.io/<repo>/`.

Until `SHEET_URL` is set, scores are saved only in that browser (offline mode).

## Editing questions
Change `questions.js`. Each entry is `[question, [A, B, C, D], correctIndex]` where 0 = A, 1 = B, 2 = C, 3 = D.

## Notes
- The Web app URL is public, so anyone with the link could post fake scores. The script rejects invalid values but cannot verify honesty. Delete bad rows in the Sheet.
- The answer key is visible in `questions.js`. Fine for classroom review, not for graded exams.
