# Sizwe Ndlovu | Software Engineer Portfolio

This is my personal portfolio website. I am an aspiring software engineer with hands-on experience in C#, HTML and CSS. I am a quick learner and ready to learn anything. This site brings together the projects I have built, what I learned from each one and a way for recruiters and teams to get in touch with me.

The site is a single-page React app with interactive 3D scenes built on Three.js.

## What's on the site

- **Hero:** an introduction with an interactive 3D desktop computer model.
- **Overview:** a short summary of who I am and the kind of engineer I want to become.
- **Work:** a note for recruiters about what I bring to an engineering team.
- **Tech:** the technologies I work with, shown as 3D icons.
- **Projects:** 14 projects with live previews, short descriptions, tags and links to the source code and live demo.
- **Project Highlights:** what I learned from building each project.
- **Contact:** a working contact form that sends messages straight to my inbox through EmailJS, next to a rotating 3D planet.

## Featured projects

| Project | Built with | Source | Live demo |
| --- | --- | --- | --- |
| Citizen Request Tracker | C#, ASP.NET Core, EF Core, SQLite | [Code](https://github.com/sizwendlovu01/Citizen-Request-Tracker) | [Live](https://citizenrequesttracker.vercel.app) |
| AI Fitness Assistant | Next.js, TypeScript, Gemini AI, Convex | [Code](https://github.com/sizwendlovu01/AI-Assistant) | [Live](https://ai-assistant-beige-nine.vercel.app) |
| Twitter Clone | HTML, CSS, JavaScript | [Code](https://github.com/sizwendlovu01/Twitter-Cloone) | [Live](https://twitterclone112.netlify.app) |
| Google Keep Clone | HTML, CSS, JavaScript | [Code](https://github.com/sizwendlovu01/Google-Keep-Clone) | [Live](https://googw.netlify.app) |
| Advice App | React, Advice Slip API | [Code](https://github.com/sizwendlovu01/advice-app) | [Live](https://advice-app-gold.vercel.app) |
| Amazon Landing Page | React, Vite, CSS | [Code](https://github.com/sizwendlovu01/amazonlandingpage) | [Live](https://amazonlandingpage-sigma.vercel.app) |
| TicTacToe | React, JavaScript, CSS | [Code](https://github.com/sizwendlovu01/TicTacToe) | [Live](https://tic-tac-toe-three-ivory-20.vercel.app) |
| Airbnb Clone | React, Node.js, Express, MongoDB | [Code](https://github.com/sizwendlovu01/AirBnb-Clone) | [Live](https://air-bnb-clone-coral.vercel.app) |
| Chatbot RAG System | Python, FastAPI, RAG | [Code](https://github.com/sizwendlovu01/Chatbot-RAG-System) | [Live](https://chatbotragsystem.vercel.app) |
| Netflix Clone | React, MongoDB, Tailwind | [Code](https://github.com/sizwendlovu01/FullStackNetflixClone) | [Live](https://fullstacknetflixclone.onrender.com) |
| Product Store | React, Node.js | [Code](https://github.com/sizwendlovu01/ProductStore) | [Live](https://productstore-z8s9.onrender.com) |
| Weather App | HTML, CSS, JavaScript | [Code](https://github.com/sizwendlovu01/WeatherApp) | [Live](https://weather-app-sizwes-projects-067b6cc4.vercel.app) |
| Urban Threads Online Store | JavaScript, Firebase, CSS | [Code](https://github.com/sizwendlovu01/Urban-Threads-Online-Store) | [Live](https://urban-threads-online-store.vercel.app) |
| Tesla Landing Page | HTML, CSS | [Code](https://github.com/sizwendlovu01/Tesla-Landing-Page) | [Live](https://thando-ecars.netlify.app) |

## Tech stack

- [React 18](https://react.dev) with [Vite](https://vitejs.dev)
- [Three.js](https://threejs.org) with React Three Fiber and Drei for the 3D scenes
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations
- [EmailJS](https://www.emailjs.com) for the contact form

## Run it locally

You need [Node.js](https://nodejs.org) and [Git](https://git-scm.com) installed.

```bash
git clone https://github.com/sizwendlovu01/portfolio-project.git
cd portfolio-project
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

To build the production version:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/         Page sections (Hero, About, Experience, Tech, Works, Feedbacks, Contact)
  components/canvas/  3D scenes (desktop computer, planet, tech balls, stars)
  constants/index.js  All site content: projects, highlights, technologies
  assets/             Images, icons and project previews
  hoc/                Shared section wrapper with scroll animations
public/               3D models (desktop_pc, planet)
```

Most content changes, such as adding a new project, only need an edit to `src/constants/index.js`.

## Contact

Use the contact form on the site, or reach me through my GitHub profile: [@sizwendlovu01](https://github.com/sizwendlovu01).

## Credits

- The site layout started from the open-source 3D Developer Portfolio tutorial by [JavaScript Mastery](https://www.youtube.com/@javascriptmastery). I rewrote the content and added my own projects and features.
- "Gaming Desktop PC" 3D model by [Yolala1232](https://sketchfab.com/Yolala1232), from [Sketchfab](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66), licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
- "Stylized planet" 3D model by [cmzw](https://sketchfab.com/cmzw), from [Sketchfab](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70), licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
