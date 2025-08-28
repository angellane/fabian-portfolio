import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {

    const frontendSkills = ["React", "TailwindCSS", "Java", "Javascript", "HTML", "CSS", "ARMv8", "C++",]
    const backendSkills = ["Git", "Python",]
    return  ( <section id="about" className="min-h-screen flex items-center justify-center py-20"
    > 
    <RevealOnScroll>
  <div className="max-w-3xl mx-auto px-4">
    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
      About Me
    </h2>

    <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
      <p className="text-gray-300 mb-6">
        Aspiring Software Engineer with a passion for creating, enjoy listening to music and reading in free time.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Frontend */}
        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
          <h3 className="text-xl font-bold mb-4">Experience with:</h3>
          <div className="flex flex-wrap gap-2">
            {frontendSkills.map((tech, key) => (
              <span
                key={key}
                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        {/* Frontend */}
        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
          <h3 className="text-xl font-bold mb-4">Currently Learning:</h3>
          <div className="flex flex-wrap gap-2">
            {backendSkills.map((tech, key) => (
              <span
                key={key}
                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                hover:shadow-[0_2px_8px_rgba(59,130,224,0.2)] transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        
      </div>
    </div>

    {/* Education & Work */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {/* Education */}
      <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
        <h3 className="text-xl font-bold mb-4">🏫 Education</h3>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>
            <strong>B.S in Computer Science</strong> - University of Limerick (2024-2028)
          </li>
          <li>Castletroy College Secondary School (2018-2024)</li>
          <li>499 Points achieved in Leaving Certificate examinations.</li>
        </ul>
      </div>

        
    </div>
  </div>
</RevealOnScroll>

    </section>
    );
};

/* <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
        <h3 className="text-xl font-bold mb-4">🏢 Work Experience</h3>
        <div className="space-y-4 text-gray-300">
          <div>
            <h4 className="font-semibold">Job Title at .....</h4>
            <p>I did this and this because this and that </p>
          </div>
          <div>
            <h4 className="font-semibold">Job title at ..............</h4>
            <p>I also did tyhis and this and this and this and that</p>
          </div>
        </div> 
      </div>

       CODE FOR WORK EXPERIENCE - TO BE ADDED WHEN APPLICABLE */


