#  Mohammed Al-Omari | Portfolio

A modern, responsive portfolio website built with React 18, TypeScript, and Tailwind CSS v4. Features a sleek glassmorphism design, smooth scroll animations, and a dynamic dark/light mode toggle.

[![Live Demo](https://img.shields.io/badge/demo-live-blue?style=flat-square)](https://mohammedal-omari.github.io/MyPortfolio/#/)

##  Features

- **Modern UI/UX**: Glassmorphism design with backdrop blur effects
- **Dark Mode**: Dark/light theme toggle that remembers your choice
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Smooth Animations**: Scroll-based reveal animations using the Intersection Observer API
- **Fast Performance**: Built with Vite for lightning-fast development and builds
- **Contact Form**: Sends messages through Formspree without leaving the page
- **Type-Safe**: Written in TypeScript for better code quality and developer experience

##  Tech Stack

### Core
- **React 18** - UI library
- **TypeScript** - Type safety and better DX
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Tools & Integrations
- **Formspree** - Contact form backend
- **ESLint** - Code linting
- **PostCSS** - CSS processing

##  Project Structure

```
MyPortfolio/
├── public/              # Static assets
├── src/
│   ├── Components/      # Reusable components
│   │   ├── DarkModeToggle.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Reveal.tsx
│   ├── data/           # Project data and content
│   │   └── projects.ts
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   ├── types/          # TypeScript type definitions
│   │   └── Project.ts
│   ├── App.tsx        
│   ├── main.tsx        
│   └── index.css      
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

##  Getting Started

### Prerequisites

- **Node.js** (20.19+ or 22.12+)
- **npm**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MohammedAl-Omari/MyPortfolio.git
   cd MyPortfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173`

##  Customization

### Adding Your Own Projects

Edit `src/data/projects.ts`:

```typescript
export const projects: Project[] = [
  {
    id: 1,
    title: "Your Project Title",
    description: "Your project description",
    tags: ["React", "TypeScript", "Tailwind"],
    github: "https://github.com/yourusername/repo"  // Optional
  },
  // Add more projects...
];
```

### Updating Personal Information

- **About page and skills**: Edit `src/pages/About.tsx`
- **Contact page**: Edit `src/pages/Contact.tsx` (location and your own Formspree form address)
- **GitHub and LinkedIn links**: Edit `src/App.tsx`

### Customizing Theme Colors

Background, text and border colors are CSS variables in `src/index.css`: `:root` is light mode and `.dark` is dark mode. Cards and buttons use Tailwind classes in the components.

##  Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production (the script uses the Windows `copy` command) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |
| `npm run deploy` | Build and publish to GitHub Pages |

##  Deployment

The site is hosted on **GitHub Pages**. The base path is set in `vite.config.ts`, and `npm run deploy` builds the project and publishes the `dist` folder with the `gh-pages` package.