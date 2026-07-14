import { Briefcase, Code2, GraduationCap, Rocket } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <p className="text-violet-400 font-semibold">
          About Me
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mt-3">
          Passionate MERN Developer
        </h2>

        <p className="mt-8 text-gray-400 leading-8 max-w-3xl">
          I'm Anuj Ghongade, a MERN Stack Developer passionate
          about building modern, scalable, and responsive web
          applications. I enjoy solving real-world problems and
          continuously learning new technologies to improve my
          development skills.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            <div className="bg-white/5 border border-white/10  rounded-2xl p-6 hover:border-violet-500 transition-all duration-300 hover:-translate-y-2">
                <Code2 className="text-violet-500 mb-4" size={35} />
                <h3 className="text-xl font-semibold">MERN Stack</h3>
                <p className="text-gray-400 mt-2">
                    Building full-stack web applications using React, Node.js, Express and MongoDB.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10  rounded-2xl p-6 hover:border-violet-500 transition-all duration-300 hover:-translate-y-2">
                <Briefcase className="text-violet-500 mb-4" size={35} />
                <h3 className="text-xl font-semibold">Projects</h3>
                <p className="text-gray-400 mt-2">
                    Developed AI Gym Management System, Job Portal, Expense Tracker and more.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10  rounded-2xl p-6 hover:border-violet-500 transition-all duration-300 hover:-translate-y-2">
                <GraduationCap className="text-violet-500 mb-4" size={35} />
                <h3 className="text-xl font-semibold">Education</h3>
                <p className="text-gray-400 mt-2">
                    Bachelor of Engineering in Information Technology.
                </p>
            </div>
            <div className="bg-white/5 border border-white/10  rounded-2xl p-6 hover:border-violet-500 transition-all duration-300 hover:-translate-y-2">
                <Rocket className="text-violet-500 mb-4" size={35} />
                <h3 className="text-xl font-semibold">Open to Work</h3>
                <p className="text-gray-400 mt-2">
                    Looking for MERN Stack Developer opportunities to build impactful products.
                </p>
            </div>
        </div>

      </div>
    </section>
  );
}

export default About;