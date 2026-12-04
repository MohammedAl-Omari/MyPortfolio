import { Link } from "react-router-dom";
import Reveal from "../Components/Reveal";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Reveal>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-gray-900 dark:text-white">
          <span className="text-blue-600 dark:text-blue-500 font-bold">Hi, I'm Mohammed</span>
        </h1>
      </Reveal>

      <Reveal>
        <p className="text-xl md:text-2xl text-gray-800 dark:text-gray-300 max-w-2xl mb-10 leading-relaxed font-medium">
           <span className="text-blue-600 dark:text-blue-400">Computer Science graduate from UiS, passionate about software development and scalable systems.</span>
        </p>
      </Reveal>

      <Reveal>
        <div className="flex gap-4 mb-20">
          <Link 
            to="/projects" 
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:scale-105 transition-all shadow-lg active:scale-95"
          >
            View My Work
          </Link>
          
          <Link 
            to="/contact" 
            className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold rounded-full border-2 border-gray-900 dark:border-gray-700 hover:scale-105 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-md active:scale-95"
          >
            Let's Talk
          </Link>
        </div>
      </Reveal>
    </div>
  );
}