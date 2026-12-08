# OpenScholar

A responsive scholarship discovery and optional application-support preview. The interface uses a feed-style opportunity directory with summaries, deadline cues, detailed source pages, and save-for-later controls. This workspace has no existing app framework or backend, so the first version is a static HTML/CSS/JavaScript app.

## Run locally

Open `index.html` in a modern browser. For install and offline app support, serve it from localhost or HTTPS. If Python is installed, run this from the project folder and keep the terminal open while browsing:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. `localhost` only works while a server is running.

No package installation or build step is required.

## Listings and admin

The directory currently contains three listings checked against official sources on 7 December 2026: the open Queen Elizabeth Commonwealth Scholarships 2027-28 cycle 1; the Australian Research Training Program, whose deadlines are set by universities; and an archived Azerbaijan government grant call whose published deadline has passed. Listings are not exhaustive. Recheck each official source before applying.

Use the heart on a listing to save it for later. Saved items and admin changes live in this browser's `localStorage`; they do not sync across devices.

Use **For admins** or **Manage listings** to add, edit, and delete listings in this browser. Changes are saved in `localStorage`; this is a local preview, not a shared publishing system. The form requires an official source URL and last-checked date, which the admin must enter after verifying the provider's details.

On supported browsers, **Install app** adds OpenScholar to the home screen. A service worker caches the app shell for offline browsing; official provider links still need an internet connection.

## Application support

Essay feedback ($25) and application review ($45) are illustrative preview prices. The interface explains that support is optional, does not guarantee an award, and does not take payment or collect contact details.
