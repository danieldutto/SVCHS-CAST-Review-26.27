# Sierra Vista CAST Weekly Review

A weekly California Science Test (CAST) review for sophomores at Sierra Vista Charter High School. It runs from January 11 to March 19, 2027, with three questions per week, a hint after the first try, an explanation after the second, and a teacher dashboard.

## Files

| File | What it is |
|---|---|
| `index.html` | The page (landing page, header, navigation) |
| `style.css` | Colors, fonts and layout |
| `script.js` | Questions, student flow, teacher dashboard, data analysis |
| `sv-logo.png` | School logo |
| `Code.gs` | Google Apps Script that stores results in a Google Sheet (not uploaded to the site; pasted into Google) |

## 1. Put the site on GitHub Pages

1. On GitHub, create a new repository (for example `cast-review`).
2. Click **Add file > Upload files**, drag in `index.html`, `style.css`, `script.js`, `sv-logo.png` and `README.md`, then **Commit changes**.
3. Go to **Settings > Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/cast-review/`.

## 2. Connect a Google Sheet so teachers can see results

GitHub Pages only hosts files. It can't store student answers, so results go to a Google Sheet.

1. Create a new Google Sheet (use the school Google account).
2. **Extensions > Apps Script**. Delete the sample code, paste in everything from `Code.gs`, and click **Save**.
3. **Deploy > New deployment**. Click the gear and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions, and copy the **Web app URL**.
5. In GitHub, open `script.js`, click the pencil icon, and paste the URL between the quotes:
   `const ENDPOINT="https://script.google.com/macros/s/.../exec";`
   Then commit the change.

Each finished week adds one row to the **Results** tab of the sheet. If a student retakes a week, the old row is replaced. Teachers press **Refresh results** on the dashboard to see new submissions.

Until `ENDPOINT` is filled in, the site runs in testing mode, and results are saved only in the browser that took the quiz.

## Teacher password

The password is `SierraVista2027`. It is set in two places, which must match:

- `PASSWORD` in `script.js` opens the dashboard.
- `STAFF_PASSWORD` in `Code.gs` lets the dashboard read results from the sheet.

Anyone can read `script.js` on a public GitHub repository, so the dashboard password there is not secret. Student results are still protected, because the Google Sheet only returns them when the correct password is checked on Google's side. To change the password, edit both files and redeploy the Apps Script (**Deploy > Manage deployments > Edit > New version**).

## Editing questions

Questions are in the `Q` list near the top of `script.js`. Each line is:

`[week, "standard", "domain", "question", ["A","B","C","D"], correctIndex (0 = A), "hint", "video search", "explanation"]`

The domain is `LS`, `PS`, `ESS` or `ETS`. Diagrams are attached to questions in the `FIG` list. For example, `q2` and `q8` show the periodic table.
