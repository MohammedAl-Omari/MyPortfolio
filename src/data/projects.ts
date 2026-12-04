// src/data/projects.ts
import type { Project } from "../types/Project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Full-Stack Image Gallery",
    description: "Course project in DAT310 Web Programming at UiS: a Flask and Vue.js image gallery with JWT authentication and password hashing. I later hardened it by fixing path traversal, a missing ownership check, an email leak and unsafe file uploads.",
    tags: ["Python", "Flask", "Vue.js", "JWT", "Axios"],
    github: "https://github.com/MohammedAl-Omari/Image_Gallery"
  },
{
  id: 2,
  title: "Modern React Portfolio",
  description: "The very site you are looking at! Built with React 18, Vite, and Tailwind v4. Features glassmorphism UI, custom dark mode, and smooth scroll animations.",
  tags: ["React", "TypeScript", "Tailwind v4", "Vite"],
  link: "/",
  github: "https://github.com/MohammedAl-Omari/MyPortfolio"
},
  {
  id: 3,
  title: "Campus Eats - Delivery System",
  description: "UiS group project: a food delivery backend in C#/.NET using Clean Architecture, CQRS with MediatR and Stripe payments.",
  tags: [".NET", "C#", "DDD", "MediatR"],

},
{
  id: 4,
  title: "Starlink TCP Performance Analysis",
  description: "Bachelor's thesis comparing TCP congestion control (BBRv2, CUBIC, NewReno) over Starlink's LEO satellite network, using the UiS TEACUP testbed with 300-second bulk transfers, analyzed with iperf3, Python and R.",
  tags: ["Networking", "Python", "iperf3", "R", "TCP/IP", "LEO Satellite"],
},
{
  id: 5,
  title: "Embedded IoT Home Assistant",
  description: "Developed a 24/7 Linux-based IoT system on Raspberry Pi 5. Integrated various smart home devices using MQTT and REST APIs to create a unified automation hub.",
  tags: ["Raspberry Pi", "Linux", "MQTT", "REST API", "IoT"],

},
{
  id: 6,
  title: "ESP32 Display Project",
  description: "C++ firmware driving four round displays over SPI, fed by a custom USB serial protocol, with a Python desktop app for clock, PC stats, Spotify and weather widgets.",
  tags: ["ESP32", "C++", "Python", "SPI", "IoT"],
},
];