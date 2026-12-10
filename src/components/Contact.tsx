import { motion } from "motion/react";
import GithubIcon from "../assets/github.svg";
import LinkedInIcon from "../assets/linkedin.svg";
import InstagramIcon from "../assets/instagram.svg";
import MailIcon from "../assets/mail.svg";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const socialLinks = [
    { name: "Instagram", icon: InstagramIcon, link: "https://instagram.com" },
    { name: "LinkedIn", icon: LinkedInIcon, link: "https://linkedin.com" },
    { name: "GitHub", icon: GithubIcon, link: "https://github.com" },
  ];

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="max-w-2xl mx-auto">
            <h2 className="text-5xl md:text-5xl mb-4 text-black font-bold underline decoration-sky-500">
              Contact
            </h2>
            <p className="text-black text-sm">
              Have a project in mind or want to collaborate? Let's connect and
              create something amazing together.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-md font-semibold text-black mb-2 text-start"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-sm text-white placeholder:text-black placeholder:text-sm focus:border-black focus:outline-none transition-colors"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-md font-semibold text-black mb-2 text-start"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-sm text-white placeholder:text-black placeholder:text-sm focus:border-black focus:outline-none transition-colors"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="message"
                  className="block text-md font-semibold text-black mb-2 text-start"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-sm text-white placeholder:text-black placeholder:text-sm focus:border-black focus:outline-none transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-black text-midnight font-semibold rounded-sm shadow-card transition-all duration-300 flex items-center justify-center gap-2"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-white text-midnight rounded-md p-8 shadow-card">
              <h3 className="text-2xl font-bold mb-6 text-black">
                Let's Connect
              </h3>
              <div className="mb-6">
                <p className="text-black">
                  I'm always open to discussing new projects, creative ideas, or
                  opportunities to be part of your vision.
                </p>
              </div>
              <div className="my-3">
                <p className="text-sm font-semibold text-start text-black">
                  Email
                </p>
              </div>
              <div className="flex items-center gap-4 mb-8">
                <img src={MailIcon} alt="mail" width={40} height={40} />
                <div>
                  <p className="font-medium text-sm text-black">
                    fazamttqn@gmail.com
                  </p>
                </div>
              </div>

              <div>
                <div className="my-3">
                  <p className="font-semibold text-start text-sm text-black">
                    Follow Me
                  </p>
                </div>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="flex items-center justify-center duration-300"
                    >
                      <img
                        src={social.icon}
                        alt={social.name}
                        width={40}
                        height={40}
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
