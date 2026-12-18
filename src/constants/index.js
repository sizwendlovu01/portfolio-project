import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  csharp,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  bamba,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  netflix,
  weather,
  store,
  threejs,
  chatbotPreview,
  airbnbPreview,
  tictactoePreview,
  amazonPreview,
  urbanThreadsPreview,
  advicePreview,
  googleKeepPreview,
  twitterPreview,
  teslaPreview,
  aiAssistantPreview,
  citizenTrackerPreview,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "FrontEnd Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Software Engineer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "C#",
    icon: csharp,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
];

const highlights = [
  {
    project: "Citizen Request Tracker",
    stack: "C# / ASP.NET Core / SQLite",
    highlight:
      "Building this in C# taught me to keep business rules in one service layer, use roles to protect pages and save each status change and its history in a single transaction.",
    link: "https://citizenrequesttracker.vercel.app",
  },
  {
    project: "AI Fitness Assistant",
    stack: "Next.js / TypeScript / Gemini AI",
    highlight:
      "Connecting a voice assistant to an AI model taught me how to turn a conversation into structured data and save it to a real-time database for each signed-in user.",
    link: "https://ai-assistant-beige-nine.vercel.app",
  },
  {
    project: "Twitter Clone",
    stack: "HTML / CSS / JavaScript",
    highlight:
      "Recreating a busy social media layout taught me how to structure complex pages and build a theme toggle that switches the whole interface between dark and light mode.",
    link: "https://twitterclone112.netlify.app",
  },
  {
    project: "Google Keep Clone",
    stack: "HTML / CSS / JavaScript",
    highlight:
      "Working on this as an intern assignment taught me how to plan features like a real team task and build a masonry grid that adapts to any screen size.",
    link: "https://googw.netlify.app",
  },
  {
    project: "Advice App",
    stack: "React / API / CSS",
    highlight:
      "This project showed me how React hooks handle loading data from an external API and how to keep state simple and predictable.",
    link: "https://advice-app-gold.vercel.app",
  },
  {
    project: "Amazon Landing Page",
    stack: "React / Vite / CSS",
    highlight:
      "Rebuilding a page this dense taught me how to break a large layout into small reusable React components.",
    link: "https://amazonlandingpage-sigma.vercel.app",
  },
  {
    project: "TicTacToe",
    stack: "React / JavaScript / CSS",
    highlight:
      "I learned how to manage all game state with a single reducer and how the Minimax algorithm lets a computer player make the best possible move.",
    link: "https://tic-tac-toe-three-ivory-20.vercel.app",
  },
  {
    project: "Airbnb Clone",
    stack: "React / Node.js / MongoDB",
    highlight:
      "Building two apps on one shared API taught me how to design endpoints that serve both guests and hosts and how to keep a full stack project organised.",
    link: "https://air-bnb-clone-coral.vercel.app",
  },
  {
    project: "Chatbot RAG System",
    stack: "Python / FastAPI / RAG",
    highlight:
      "I learned how Retrieval-Augmented Generation works by splitting a PDF into searchable passages and giving an AI model only the context it needs to answer accurately.",
    link: "https://chatbotragsystem.vercel.app",
  },
  {
    project: "Netflix Clone",
    stack: "React / MongoDB / Tailwind",
    highlight:
      "Building this taught me how authentication works from end to end and how to fetch live data without slowing down the user interface.",
    link: "https://fullstacknetflixclone.onrender.com",
  },
  {
    project: "Product Store",
    stack: "React / Node.js / Database",
    highlight:
      "I learned how to manage global state cleanly and how to structure a full stack app so it is ready for real deployment.",
    link: "https://productstore-z8s9.onrender.com",
  },
  {
    project: "Weather App",
    stack: "HTML / CSS / JavaScript",
    highlight:
      "My first API project. I learned to call a real weather API and turn the response into clear information for any city.",
    link: "https://weather-app-sizwes-projects-067b6cc4.vercel.app",
  },
  {
    project: "Urban Threads Online Store",
    stack: "JavaScript / Firebase / CSS",
    highlight:
      "Connecting a store to Firebase taught me how user sign-in works and how to save a shopping cart so it is still there when users come back.",
    link: "https://urban-threads-online-store.vercel.app",
  },
  {
    project: "Tesla Landing Page",
    stack: "HTML / CSS",
    highlight:
      "This early project helped me practise layout and positioning in pure CSS to build a full-screen product showcase.",
    link: "https://thando-ecars.netlify.app",
  },
];

const projects = [
  {
    name: "Citizen Request Tracker",
    description:
      "Built a municipal service request system in C# with ASP.NET Core Razor Pages and Entity Framework Core. Citizens report problems like potholes and get a reference number to track them. Staff move each request through clear status rules and every change is saved in an audit trail.",
    tags: [
      {
        name: "csharp",
        color: "blue-text-gradient",
      },
      {
        name: "aspnetcore",
        color: "green-text-gradient",
      },
      {
        name: "sqlite",
        color: "pink-text-gradient",
      },
    ],
    image: citizenTrackerPreview,
    source_code_link: "https://github.com/sizwendlovu01/Citizen-Request-Tracker",
    source_code_link1: "https://citizenrequesttracker.vercel.app",
  },
  {
    name: "AI Fitness Assistant",
    description:
      "Built an AI fitness assistant with Next.js and TypeScript. Users talk to a voice assistant about their goals and the Gemini AI model generates a personalised workout plan and diet program. Includes Clerk sign-in and a real-time Convex database.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "gemini-ai",
        color: "pink-text-gradient",
      },
    ],
    image: aiAssistantPreview,
    source_code_link: "https://github.com/sizwendlovu01/AI-Assistant",
    source_code_link1: "https://ai-assistant-beige-nine.vercel.app",
  },
  {
    name: "Twitter Clone",
    description:
      "Built a responsive Twitter (X) clone with HTML, CSS and JavaScript. Includes a home feed, profile page, explore section and a dark and light mode toggle.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: twitterPreview,
    source_code_link: "https://github.com/sizwendlovu01/Twitter-Cloone",
    source_code_link1: "https://twitterclone112.netlify.app",
  },
  {
    name: "Google Keep Clone",
    description:
      "Built a responsive note-taking app inspired by Google Keep as a junior intern assignment. Users can create and delete notes in a masonry grid layout that adapts to desktop and mobile.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: googleKeepPreview,
    source_code_link: "https://github.com/sizwendlovu01/Google-Keep-Clone",
    source_code_link1: "https://googw.netlify.app",
  },
  {
    name: "Advice App",
    description:
      "Built a React app that fetches random advice from the Advice Slip API on demand. It demonstrates API integration, asynchronous data handling and a clean responsive interface.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "api",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: advicePreview,
    source_code_link: "https://github.com/sizwendlovu01/advice-app",
    source_code_link1: "https://advice-app-gold.vercel.app",
  },
  {
    name: "Amazon Landing Page",
    description:
      "Recreated the Amazon homepage in React with a search bar, navigation menu, product category cards and promotional banners. Focused on matching a real-world e-commerce layout with a responsive design.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "vite",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: amazonPreview,
    source_code_link: "https://github.com/sizwendlovu01/amazonlandingpage",
    source_code_link1: "https://amazonlandingpage-sigma.vercel.app",
  },
  {
    name: "TicTacToe",
    description:
      "Built a Tic Tac Toe game in React with a two-player mode and an unbeatable computer opponent powered by the Minimax algorithm. A single reducer manages the board, scoreboard and undo history.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tictactoePreview,
    source_code_link: "https://github.com/sizwendlovu01/TicTacToe",
    source_code_link1: "https://tic-tac-toe-three-ivory-20.vercel.app",
  },
  {
    name: "Airbnb Clone",
    description:
      "Built a full-stack short-term rental marketplace with a guest site for discovering and booking stays and a host dashboard for managing listings and reservations. Both share one Node.js, Express and MongoDB API.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "node.js",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: airbnbPreview,
    source_code_link: "https://github.com/sizwendlovu01/AirBnb-Clone",
    source_code_link1: "https://air-bnb-clone-coral.vercel.app",
  },
  {
    name: "Chatbot RAG System",
    description:
      "Built a Retrieval-Augmented Generation assistant that answers questions about a coding bootcamp using its student handbook PDF as the knowledge base. A Python FastAPI backend finds the most relevant passages and sends them to the Grok (xAI) model to generate grounded answers.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "fastapi",
        color: "green-text-gradient",
      },
      {
        name: "rag",
        color: "pink-text-gradient",
      },
    ],
    image: chatbotPreview,
    source_code_link: "https://github.com/sizwendlovu01/Chatbot-RAG-System",
    source_code_link1: "https://chatbotragsystem.vercel.app",
  },
  {
    name: "Full-Stack Developer (Netflix Clone)",
    description:
      "Built a fully functional Netflix-inspired web application as part of a comprehensive full-stack development course. This project focused on modern UI/UX, secure authentication, real-time data fetching, and responsive design — deployed and production-ready.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: netflix,
    source_code_link: "https://github.com/sizwendlovu01/FullStackNetflixClone",
    source_code_link1: "https://fullstacknetflixclone.onrender.com",
  },
  {
    name: "Full-Stack Developer (Product Store)",
    description:
      "Developed a scalable and secure full-stack web application using the PERN stack as part of an advanced development course. Focused on performance, global state management, modern UI design, and real-world deployment practices — deployed and production-ready.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "node.js",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: store,
    source_code_link: "https://github.com/sizwendlovu01/ProductStore",
    source_code_link1: "https://productstore-z8s9.onrender.com",
  },
  {
    name: "Weather App",
    description:
      "Built a Weather App using HTML CSS and JavaScript. This app gets the current weather data from Fess API fey from OpenWeatherMap and displays the weather information like Temperature,  Weather condition, Humidity and Wind Speed according to the city on the website.",
    tags: [
      {
        name: "api",
        color: "blue-text-gradient",
      },
      {
        name: "javaScript",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: weather,
    source_code_link: "https://github.com/sizwendlovu01/WeatherApp",
    source_code_link1: "https://weather-app-sizwes-projects-067b6cc4.vercel.app",
  },
  {
    name: "Urban Threads Online Store",
    description:
      "Built a responsive e-commerce store for a streetwear brand with vanilla JavaScript and Firebase. Features email and Google sign-in, a shopping cart that syncs to Firestore and a smooth checkout flow.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "firebase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: urbanThreadsPreview,
    source_code_link: "https://github.com/sizwendlovu01/Urban-Threads-Online-Store",
    source_code_link1: "https://urban-threads-online-store.vercel.app",
  },
  {
    name: "Tesla Landing Page",
    description:
      "Recreated the Tesla landing page with HTML and CSS. Features a full-screen vehicle showcase, a navigation bar and call-to-action buttons styled to match the original.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
    ],
    image: teslaPreview,
    source_code_link: "https://github.com/sizwendlovu01/Tesla-Landing-Page",
    source_code_link1: "https://thando-ecars.netlify.app",
  },
];

export { services, technologies, experiences, highlights, projects };
