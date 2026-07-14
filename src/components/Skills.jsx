import { delay, motion, scale } from "framer-motion";
import {FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaDocker, FaAws} from "react-icons/fa";
import { SiJavascript, SiExpress, SiMongodb, SiTailwindcss,SiPostman} from "react-icons/si";
const skills = [
  {
    name: "React",
    icon: <FaReact className="text-cyan-400" />,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs className="text-green-500" />,
  },
  {
    name: "Express",
    icon: <SiExpress className="text-gray-300" />,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-green-600" />,
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-yellow-400" />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-sky-400" />,
  },
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-orange-600" />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-blue-500" />,
  },
  {
    name: "Git",
    icon: <FaGitAlt className="text-orange-500" />,
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-white" />,
  },
  {
    name: "Docker",
    icon: <FaDocker className="text-blue-500" />,
  },
  {
    name: "AWS",
    icon: <FaAws className="text-orange-400" />,
  },
  {
    name: "Postman",
    icon: <SiPostman className="text-orange-500" />,
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <p className="text-violet-400 font-semibold">
          Skills
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mt-3">
          My Tech Stack
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl">
          Technologies and tools I use to build scalable,
          responsive and modern web applications.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-12">
            {skills.map((skill,index) => (
                <motion.div
                key={skill.name} 
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index*0.1 }}
                viewport={{once:true}} whileHover={{scale:1.05,y:-8,}}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:border-violet-500 cursor-pointer hover:-translate-y-2 transition-all duration-300">
                    <div className="text-5xl">
                        {skill.icon}
                    </div>

                    <h3 className="text-lg font-semibold">
                        {skill.name}
                    </h3>
                </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;