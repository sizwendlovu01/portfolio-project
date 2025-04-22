import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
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
  {
    title: "React.js Developer",
    company_name: "Bamba Online Store",
    icon: bamba,
    iconBg: "#383E56",
    date: "Feb 2024 - May 2024",
    points: [
      "Front-end applications used React JS and Tailwind CSS, ensuring seamless user experiences and responsiveness.",
      "Integrated front-end logic with APIs to simulate real-world functionality, including product listings, user authentication using JSON Auth, and checkout processes.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Backend with Express, Node.js and MongoDB.",
    ],
  },
  {
    title: "Backend API Developer / AI Integration Engineer",
    company_name: "Bamba Online Store",
    icon: bamba,
    iconBg: "#E6DEDD",
    date: "April 2024 - Jun 2024",
    points: [
      "Developed RESTful API endpoints to handle file uploads and summarize content dynamically.",
      "Implemented request validation and robust error handling for a secure, stable interface.",
      "Built in rate limiting and token-based authentication for controlled API access.",
      "Engineered the pipeline to accept raw PDFs, extract content, and return smart TL;DR-style summaries along with metadata (e.g., title, author, keyword density).",
    ],
  },
  {
    title: "Backend Developer / AI Solutions Architect",
    company_name: "Bamba Online Store",
    icon: bamba,
    iconBg: "#383E56",
    date: "Feb 2024 - Jun 2024",
    points: [
      "Architected a modular backend supporting both Node.js and Python environments.",
      "Built scalable RESTful APIs using Express (Node.js) and FastAPI (Python) to support high throughput.",
      "Designed and optimized PostgreSQL database schema for performance and flexibility.",
      "Ensured deployment readiness with Docker and CI/CD pipelines.",
    ],
  },
  
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Sizwe proved me wrong.",
    name: "Musa Mabuza",
    designation: "Founder",
    company: "Bamba TN",
    image: "",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Sizwe does.",
    name: "Mark Smith",
    designation: "COO",
    company: "Bamba TN",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Kyd",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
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
];

export { services, technologies, experiences, testimonials, projects };
