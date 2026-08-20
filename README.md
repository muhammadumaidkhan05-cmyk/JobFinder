# JobNest — Job Finder Dashboard

A responsive Job Finder web app built with **React.js**, **React Router DOM**, and **Tailwind CSS** as a one-week internship assignment. No backend — all job data is local dummy data, and saved jobs persist via **LocalStorage**.

## Features

- **Home page** — hero with search call-to-action, featured jobs, and a "Why use JobNest?" section.
- **Jobs page** — browse 10 dummy jobs, search by title/company/skill, filter by job type and location.
- **Job Details page** — dynamic route (`/jobs/:id`) with full job info and an Apply button.
- **Saved Jobs page** — save/unsave jobs from anywhere in the app; saved jobs persist across page refreshes via LocalStorage; shows an empty state when nothing is saved.
- Fully responsive (mobile, tablet, desktop) with a mobile nav menu.
- Built from small, reusable components: `Navbar`, `Footer`, `JobCard`, `SearchBar`, `Filter`, `Button`.

## Tech Stack

- React.js (Vite)
- React Router DOM
- Tailwind CSS
- lucide-react (icons)
- LocalStorage (saved jobs persistence)

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── JobCard.jsx
│   ├── SearchBar.jsx
│   ├── Filter.jsx
│   └── Button.jsx
├── pages/
│   ├── Home.jsx
│   ├── Jobs.jsx
│   ├── JobDetails.jsx
│   └── SavedJobs.jsx
├── data/
│   └── jobs.js
├── hooks/
│   └── useSavedJobs.js
├── App.jsx
└── main.jsx
```

## Setup Instructions

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Notes

- All job listings live in `src/data/jobs.js` — edit this file to add or change jobs.
- Saved jobs are stored under the `jobnest_saved_jobs` key in LocalStorage.
- The "Apply Now" button is a placeholder (shows an alert) since this is a frontend-only assignment with no backend.

## Screenshots

_Add screenshots of the Home, Jobs, Job Details, and Saved Jobs pages here before submission._
