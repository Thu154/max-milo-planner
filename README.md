# Max & Milo planner

A personal planner where getting things done makes a garden grow. Two cats, Max and Milo, cheer you on.

This is a demo. Everything in it is made-up sample data, and your changes stay in your own browser.

## Features

- **Overview:** today's work, meetings and reminders. Each task is a flower that blooms when you finish it.
- **Calendar:** month view and a week view with time blocks. Overlapping events sit side by side.
- **Savings:** monthly budgets, savings jars, and a money tree that grows a cat flower for every 10,000 baht.
- **Gold:** a cat house that fills with gold bars, with price charts.
- **Recap:** spending and saving by month and year.
- **More:** wish list with photos, notes, trips, braces visits, and pages you build yourself.
- Five colour themes, light and dark mode, and layouts for phone and desktop.

## How it is built

Plain HTML, CSS and JavaScript, with no framework and no build step.

| File | What it does |
|---|---|
| `index.html` | Page structure and the cat drawings (SVG) |
| `css/planner.css` | Styles and themes |
| `js/planner.js` | The planner: state, views and actions |
| `js/host.js` | Storage, photos and calendar. The only file to change to use a real database |
| `js/sample-data.js` | Sample data, with dates worked out from today |

## Run it

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

To put it on Vercel, import this repository and choose **Other** as the framework. There is no build command.

## Next

- Sign in and save to a Postgres database (Supabase), with row level security so people see only their own data
