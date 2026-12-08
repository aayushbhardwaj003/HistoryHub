# HistoryHub

HistoryHub is an interactive history exploration web application that allows users to discover important historical events from any selected date. Instead of reading static historical records, users can explore categorized events with a modern interactive interface.

## Features

- View historical events for any date
- Automatically loads today's historical events on startup
- Categorized events:
  - Politics
  - Science
  - Wars
  - Sports
  - Culture
- Search events by keywords
- Filter events by category
- Detailed event view with:
  - Wikipedia summaries
  - Images
  - Historical descriptions
- Modern animated UI with dark theme
- Responsive design

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- Axios
- CORS

### APIs
- Wikipedia "On This Day" API
- Wikipedia Summary API

## Installation

Clone the repository:

```bash
git clone https://github.com/aayushbhardwaj003/HistoryHub.git
cd HistoryHub
```

Install dependencies:

```bash
npm install
```

Start the backend server (runs on port `5000`):

```bash
npm start
```

Open `history hub.html` in your browser to use the frontend interface.

## API Endpoints

- `GET /events?month=MM&day=DD` — Fetches historical events for the given month and day from the Wikipedia "On This Day" API.
- `GET /detail?slug=PAGE_SLUG` — Fetches the summary, thumbnail, description, and Wikipedia page URL for a specific event slug from the Wikipedia Summary API.

## Project Structure

- `server.js` — Express backend server exposing `/events` and `/detail` on port `5000`
- `history hub.html` — Frontend interface
- `package.json` / `package-lock.json` — Node.js project configuration and dependencies (`express`, `axios`, `cors`)
