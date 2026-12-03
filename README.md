# Student Study Dashboard

A small **HTML + CSS + JavaScript** study planner for students. No server, frameworks, or external libraries needed.

## Features
- Add a task with course name, title and due date
- Mark tasks complete or delete them
- Filter by All, To do and Completed
- Sort tasks by due date
- Progress statistics, today's date and overdue indicator
- Persists locally using browser `localStorage`

## Run
Open `index.html` in Chrome, Firefox or Edge. You can also host this static site using GitHub Pages.

## Privacy and limitations
Data stays in the current browser's local storage. No account, cloud sync, collaboration or database. Clearing browser data can remove tasks. The app deliberately does not claim production-grade security.

## Technologies
Semantic HTML, responsive CSS, DOM events, JavaScript arrays, Date, localStorage.

## Manual test checklist
1. Add a valid task and reload: it should still appear.
2. Try blank fields: browser should prevent submission.
3. Mark completed, then switch filters.
4. Delete a task and reload: it stays deleted.
5. Check dates in the past show an overdue tag.

## Ideas for future improvements
Edit tasks, accessibility refinements, export to JSON, and calendar integration.
