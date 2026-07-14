import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";




import { DiGithub } from "react-icons/di";
import { FaLinkedin } from "react-icons/fa";

function Contact() {

  const [form, setForm] = useState({
    name:"",
    email:"",
    message:""
  });

  const handleChange = (e) =>{
    setForm({
      ...form,
      [e.target.name] : e.target.value,
    })
  }

  const sendEmail = async(e) =>{
    e.preventDefault()
    try {
      await emailjs.send(
        "service_39bz70f",
        "template_q39aufm",

        {
          form_name: form.name,
          from_email: form.email,
          message: form.message
        },
        "I3hsWOWefzSprwJe8"
      )

    toast.success('Message sent successfully!')
    setForm({
      name: "",
      email: "",
      message: "",
    })
    } catch (error) {
      console.log(error);
      toast.error('Failed to send message.')
    }
  }

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center">
          <p className="text-violet-400 uppercase tracking-widest font-semibold">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Let's Build Something Amazing
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            I'm currently open to internships and full-time MERN Stack
            Developer opportunities. Feel free to connect with me.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >

            {/* Email */}

            <div className="flex items-center gap-5 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 transition">

              <div className="w-14 h-14 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                <Mail />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Email
                </h3>

                <p className="text-gray-400">
                  anujghongade100@gmail.com
                </p>
              </div>

            </div>

            {/* Phone */}

            <div className="flex items-center gap-5 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 transition">

              <div className="w-14 h-14 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                <Phone />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Phone
                </h3>

                <p className="text-gray-400">
                  +91 9022881602
                </p>
              </div>

            </div>

            {/* Location */}

            <div className="flex items-center gap-5 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 transition">

              <div className="w-14 h-14 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                <MapPin />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Location
                </h3>

                <p className="text-gray-400">
                  Pune, Maharashtra, India
                </p>
              </div>

            </div>

            {/* Social */}

            <div className="flex gap-5 pt-4">

              <a
                href="https://github.com/AnuJGhonGade07?tab=repositories"
                className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-violet-600 transition"
              >
                <DiGithub size={30}/>
              </a>

              <a
                href="https://www.linkedin.com/in/anuj-ghongade88/"
                className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-violet-600 transition"
              >
                <FaLinkedin size={30} />
              </a>

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.form onSubmit={sendEmail}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6"
          >

            <input
              type="text"
              value={form.name}
              name="name"
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full bg-transparent border border-white/10 rounded-xl p-4 outline-none focus:border-violet-500"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full bg-transparent border border-white/10 rounded-xl p-4 outline-none focus:border-violet-500"
            />

            <textarea
              rows="6"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full bg-transparent border border-white/10 rounded-xl p-4 outline-none resize-none focus:border-violet-500"
            ></textarea>

            <button type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 cursor-pointer py-4 rounded-xl flex justify-center items-center gap-2 transition"
            >
              <Send size={18} />

              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;