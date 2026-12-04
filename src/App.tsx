import { Routes, Route, Link } from "react-router-dom";
import { Github, Linkedin } from "lucide-react"; 
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import DarkModeToggle from "./Components/DarkModeToggle";

export default function App() {
  return (
    <div className="min-h-screen w-full p-8 flex flex-col">
      <nav className="flex flex-wrap items-center gap-4 md:gap-6 mb-10 border-b pb-4 theme-border">
        
        {/* --- LOGO SECTION --- */}
        <Link to="/" className="flex items-center shrink-0">
          <img 
            src="./logo.png" 
            alt="Logo" 
            className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 hover:scale-110 transition-transform" 
          />
        </Link>

        {/* --- NAVIGATION LINKS --- */}
        <div className="flex gap-2 md:gap-4 order-last w-full sm:order-none sm:w-auto">
          <Link to="/projects" className="font-semibold hover:text-blue-500 transition-colors px-3 py-1 text-[10px] uppercase tracking-wider rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-transparent dark:border-gray-700">Projects</Link>
          <Link to="/about" className="font-semibold hover:text-blue-500 transition-colors px-3 py-1 text-[10px] uppercase tracking-wider rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-transparent dark:border-gray-700">About</Link>
          <Link to="/contact" className="font-semibold hover:text-blue-500 transition-colors px-3 py-1 text-[10px] uppercase tracking-wider rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-transparent dark:border-gray-700">Contact</Link>
        </div>
        
        <div className="ml-auto flex items-center gap-4">
          <a 
            href="https://github.com/MohammedAl-Omari" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block text-muted hover:text-blue-500 transition-colors px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-transparent dark:border-gray-700"
          >
            <Github size={20} />
          </a>
          <a 
            href="https://www.linkedin.com/in/mohammed-al-omari-680890233/"
            target="_blank" 
            rel="noopener noreferrer"
            className="block text-muted hover:text-blue-500 transition-colors px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-transparent dark:border-gray-700"
          >
            <Linkedin size={20} />
          </a>
          <div className="h-6 w-[1px] bg-gray-300 dark:bg-gray-700 hidden sm:block mx-1"></div>
          <DarkModeToggle />
        </div>
      </nav>
    
      <main className="max-w-4xl mx-auto flex-grow w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

    </div>
  );
}