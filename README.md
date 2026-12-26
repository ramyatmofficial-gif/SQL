# SQL revision session

A 2-hour interactive revision app for Grade 12 Informatics Practices (065).

- Unit 3: Review of Database Concepts and SQL
- Unit 4: Database Query using SQL

It has a starter, 12 concept cards, an SQL lab, a 70-mark test with marks at the side, and a report with a badge. SQL runs inside the page, so students do not need to install MySQL.

## Files

| File | What it does |
|---|---|
| `index.html` | The app that students open |
| `data.js` | All questions, answers, notes and tables |
| `engine.js` | Runs MySQL-style queries and marks them |
| `sql-asm.js` | The database engine (sql.js, MIT licence) |
| `sql-js-LICENSE.txt` | Licence for sql.js |

Keep all the files together in the main folder and do not rename them.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `sql-revision`.
2. Choose **Add file**, then **Upload files**. Drag in all the files and choose **Commit changes**.
3. Open **Settings**, then **Pages**.
4. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
5. Wait a minute or two and refresh. The link looks like `https://YOUR-USERNAME.github.io/sql-revision/`.

## Change a question

Open `data.js` on GitHub, choose the pencil icon, edit the text and commit. For multiple choice questions, write the correct option first; the app shuffles the options for students.

## Good to know

- Marks are saved only in each student's own browser. Students use **Copy the report** or **Download the report** to send their result.
- On a shared computer, choose **Clear and start again** on the Start page before the next student begins.
- The answers are in `data.js`, so anyone who opens the repository can read them.
