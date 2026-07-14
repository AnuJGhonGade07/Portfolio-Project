import { motion } from "framer-motion";
import {
  ExternalLink,
  Dumbbell,
  BriefcaseBusiness,
  Wallet, NotebookPen
} from "lucide-react";
import { DiGithub } from "react-icons/di";



const projects = [
  {
    featured: true,
    icon: <Dumbbell size={35} />,
    title: "AI Gym Management System",

    description:
      "A complete MERN Stack Gym Management platform with secure authentication, AI-powered query resolution, membership management, attendance tracking and responsive dashboard.",

    features: [
      "JWT Authentication",
      "Role Based Access",
      "Membership Management",
      "Attendance Tracking",
      "AI Query Resolution",
      "Cloudinary Image Upload",
    ],

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind",
    ],

    github: "https://github.com/AnuJGhonGade07/AI-Powered-Gym-Management-System------FitTrack-Pro",
  },


  {
    featured: false,

    icon: <Wallet size={35} />,

    title: "Expense Tracker",

    description:
      "Track income, expenses and visualize spending using charts with authentication and responsive dashboard.",

    features: [
      "Authentication",
      "CRUD Operations",
      "Expense Dashboard",
      "Responsive UI",
    ],

    tech: ["React", "Express", "MongoDB", "JWT", "Tailwind"],

    github: "https://github.com/AnuJGhonGade07/Expense-Tracker",    

  },
  {
  featured: false,

  icon: <NotebookPen size={35} />,

  title: "NoteFlow",

  description:
    "A MERN stack note management application with secure authentication, enabling users to create, edit, organize, search, and manage notes with a modern responsive dashboard.",

  features: [
    "JWT Authentication",
    "CRUD Operations",
    "Search & Categories",
    "Responsive Dashboard",
  ],

  tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind"],

  github: "https://github.com/AnuJGhonGade07/NoteFlow---Full-Stack-Note-Management-Application",

  
  }
];

function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="text-center">
          <p className="text-violet-400 font-semibold uppercase tracking-widest">
            Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Featured Projects
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            Some of my best MERN Stack projects focused on solving real-world
            problems with clean architecture and responsive design.
          </p>
        </div>

        {/* Project Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              whileHover={{
                y: -10,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg p-7 hover:border-violet-500 transition-all duration-300"
            >
              {/* Featured */}

              {project.featured && (
                <span className="inline-block bg-violet-600 text-white text-xs px-4 py-2 rounded-full mb-6">
                  ⭐ Featured Project
                </span>
              )}

              {/* Icon */}

              <div className="w-16 h-16 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center mb-6">
                {project.icon}
              </div>

              {/* Title */}

              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              {/* Description */}

              <p className="text-gray-400 mt-4 leading-7">
                {project.description}
              </p>

              {/* Features */}

              <div className="space-y-3 mt-7">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <span className="text-green-400">✔</span>

                    <span className="text-gray-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tech */}

              <div className="flex flex-wrap gap-2 mt-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}

              <div className="flex gap-4 mt-8">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 transition-all duration-300 py-3"
                >
                  <DiGithub  size={18} />

                  GitHub
                </a>

                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;