---

Backroads Travel

A responsive travel agency landing page built with React, showcasing tours and travel services.

Preview

The site includes the following sections:

- Navbar — navigation links with social media icons
- Hero — full-screen banner with a call-to-action
- About — brief introduction to the company
- Services — highlights: saving money, endless hiking, amazing comfort
- Tours — featured tour cards (Tibet Adventure, Best of Java, Explore Hong Kong)
- Footer — page links and social links

Tech Stack

- https://react.dev/
- https://create-react-app.dev/
- https://fontawesome.com/ (icons via CDN)

Getting Started

Prerequisites: Node.js >= 14

# Install dependencies

npm install

# Start the development server

npm start

Open http://localhost:3000 in your browser.

Available Scripts

┌───────────────┬─────────────────────────────────────────────┐
│ Command │ Description │
├───────────────┼─────────────────────────────────────────────┤
│ npm start │ Run in development mode with hot-reload │
├───────────────┼─────────────────────────────────────────────┤
│ npm test │ Run tests in interactive watch mode │
├───────────────┼─────────────────────────────────────────────┤
│ npm run build │ Build optimized production bundle to build/ │
└───────────────┴─────────────────────────────────────────────┘

Project Structure

src/
├── components/
│ ├── Navbar.js
│ ├── Hero.js
│ ├── About.js
│ ├── Services.js
│ ├── Tours.js
│ ├── Title.js
│ └── Footer.js
├── images/ # Tour images
├── data.js # Page links, social links, services, and tours data
├── index.css # Global styles
└── App.js # Root component

Customization

All site content (tours, services, nav links, social links) is centralized in src/data.js — edit that file to update
the site without touching component code.
