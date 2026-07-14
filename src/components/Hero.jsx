import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { FaReact, FaNodeJs, FaGithub, FaDocker, FaAws, FaJs } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import { TypeAnimation } from "react-type-animation"

export default function Hero(){

    
    return(
        <section id="Home" className="min-h-screen flex items-center justify-center px-6 pt-20">

            <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">

                {/* Left Side */}
                <motion.div initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                    <p className="text-violet-400 font-semibold mb-3">👋 Hello, I'm</p>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">Anuj 
                        <span className="bg-gradient-to-r from via-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent"> Ghongade</span>
                    </h1>

                    <TypeAnimation
                        sequence={[
                            "MERN Stack Developer",
                            2000,
                            "Full Stack Developer",
                            2000,
                            "React Developer",
                            2000,
                            "Backend Developer",
                            2000,]}

                        wrapper="h2" speed={40} repeat={Infinity} className="text-2xl md:text-3xl font-semibold text-violet-400 mt-6"/>

                    <p className="text-gray-400 mt-6 max-w-xl leading-8">
                        I build responsive, scalable and modern web
                        applications using React, Node.js, Express and
                        MongoDB. Passionate about creating clean UI and
                        solving real-world problems.
                    </p>

                    <div className="flex gap-5 mt-8">
                        <button onClick={() => (window.location.hash = "projects")}
                        className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:translate-y-1 hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-500/30 cursor-pointer">
                            View Projects
                            <ArrowRight size={18} />
                            
                        </button>
                        <button 
                            onClick={() => {
                            const link = document.createElement("a");
                            link.href = "/Anuj_Resume.pdf";
                            link.download = "Anuj_Resume.pdf";
                            link.click();}}
                        className=" flex items-center gap-2 rounded-xl cursor-pointer border border-violet-500 font-semibold text-violet-400 transition-all duration-300 hover:translate-y-1 hover:bg-violet-500 px-6 py-3 hover:text-white">
                            <Download size={18} />
                            Resume
                        </button>
                    </div>
                </motion.div>
                <div className="flex justify-center">
                   
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
                    className="relative w-80 h-80 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 flex items-center justify-center">

                        <h2 className="text-5xl font-bold text-violet-500">&lt;/&gt;</h2>

                        <FaReact className="absolute top-5 left-8 text-cyan-400 text-4xl animate-bounce" />

                        <FaNodeJs className="absolute top-6 right-8 text-green-500 text-4xl animate-bounce" />

                        <FaJs className="absolute top-3 text-yellow-300 text-4xl " />

                        <SiMongodb className="absolute bottom-8 left-8 text-green-400 text-4xl animate-bounce" />

                        <SiExpress className="absolute bottom-8 right-8 text-gray-300 text-4xl animate-bounce" />

                        <FaDocker className="absolute left-4 top-1/2 text-blue-400 text-4xl " />

                        <FaAws className="absolute right-4 top-1/2 text-yellow-400 text-4xl " />

                        <FaGithub className="absolute bottom-3 text-white text-4xl " />                
                    </motion.div>
                </div>
            </div>
        </section>
    )
}