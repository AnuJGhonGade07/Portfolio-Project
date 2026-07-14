import { nav } from "framer-motion/client"

const Navlink = [
    'About',
    'Skills',
    'Projects',
    'Contact',
]

export default function Navbar(){
    return(
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#030712]/80 border-b border-white/10 shadow-lg shadow-black/20">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4"> 
                {/* Logo */}
                <a href="/" className="text-2xl font-bold text-white tracking-wide hover:text-violet-500">
                    Anuj.<span className="text-2xl font-bold text-violet-500 tracking-wide hover:text-white">Dev_</span>
                </a>

                {/* Navigation Links */}
                <ul className="hidden md:flex items-center gap-8">
                    {Navlink.map((link)=>(
                        <li key={link}>
                            <a href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-violet-400 transition duration-300">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
                <button 
                onClick={() => {
                            const link = document.createElement("a");
                            link.href = "/Anuj_Resume.pdf";
                            link.download = "Anuj_Resume.pdf";
                            link.click();}}
                className="bg-violet-600 hover:bg-violet-700 transition 
                px-6 py-3 rounded-full cursor-pointer text-white font-medium">Resume</button>
            </div>
        </nav>
    )
}