import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import { useEffect } from "react";

export const Projects = () => {
const [errorPage, setErrorPage] = useState(false);
const [showPage, setShowPage] = useState(false);

useEffect(() => {
  if (errorPage) {
    setShowPage(false); // start hidden
    const timer = setTimeout(() => setShowPage(true), 10); // tiny delay to trigger transition
    return () => clearTimeout(timer);
  } else {
    setShowPage(false); // hide again when going back
  }
}, [errorPage]);

if (errorPage) {
  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center bg-black text-white transition-all duration-200 ${
        showPage ? "opacity-100 blur-0" : "opacity-0 blur-sm"
      }`}
    >
      <h1 className="text-4xl font-bold mb-4">🚨 ERROR</h1>
      <p className="mb-6 text-lg text-gray-300">
        You’re already here — this website <em>is</em> the project
      </p>
      <button
        onClick={() => setErrorPage(false)}
        className="px-6 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition"
      >
        Go Back
      </button>
    </div>
  );
}

  return (
    
    <section id="projects" className="min-h-screen flex items-center justify-center py-20"> 
    <RevealOnScroll>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> 
          <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30
          hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition-all">
            <h3 className="font-semibold mb-2">This Portfolio!</h3>
            <p className="text-gray-300 mb-4">Developed with:</p>
            
            <div className="flex flex-wrap gap-2">
              {["React", "TailwindCSS", "Vite"].map((tech, key) => (
                <span 
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                  hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex justify-between items-center"> 
                <button 
                  onClick={() => setErrorPage(true)} 
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                  >
                     View Project ➡
                </button>
            </div>
          </div>
          <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30
          hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition-all">
            <h3 className="font-semibold mb-2">Booze & Bytes</h3>
            <p className="text-gray-300 mb-4">Group video game project developed as part of CDG Module in college.</p>
            <p className="text-gray-300 mb-4">Game link in final diary entry!</p>
            
            <div className="flex flex-wrap gap-2">
              {["C++", "FL Studio", "PhotoShop", "Unity"].map((tech, key) => (
                <span 
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                  hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex justify-between items-center"> 
                <a href="https://fabianferreira36.wixsite.com/development-diary-1"
                 className="text-blue-400 hover:text-blue-300 transition-colors my-4" target="_blank" rel="noopener noreferrer"> 
                    View Diary ➡ 
                </a>
            </div>
          </div>
          <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30
          hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition-all">
            <h3 className="font-semibold mb-2">Limerick Animal Welfare Website</h3>
            <p className="text-gray-300 mb-4">Group web design project as part of Representation and Modelling module in college.</p>
            
            <div className="flex flex-wrap gap-2">
              {["HTML", "CSS",].map((tech, key) => (
                <span 
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                  hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex justify-between items-center"> 
                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4" > 
                    View Project ➡ 
                </a>
            </div>
          </div>
          
        </div>
      </div>
      </RevealOnScroll>
    
    
    
    
    
    </section>
  );
};