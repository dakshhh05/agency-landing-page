import React from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";

const Footer = ({ theme }) => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-slate-50 dark:bg-gray-900 pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40"
    >
      <div className="flex flex-col lg:flex-row justify-between gap-12">
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-5 text-sm text-gray-700 dark:text-gray-400"
        >
          <img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            className="w-32 sm:w-44"
            alt="Logo"
          />

          <p className="max-w-md leading-6">
            From strategy to execution, we craft digital solutions that move
            your business forward.
          </p>

          <ul className="flex flex-wrap gap-6 font-medium">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Home
              </a>
            </li>

            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#services"
              >
                Services
              </a>
            </li>

            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#our-work"
              >
                Our Work
              </a>
            </li>

            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#contact"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-md w-full text-gray-600 dark:text-gray-400"
        >
          <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
            Subscribe to our newsletter
          </h3>

          <p className="text-sm mt-2 mb-6 leading-6">
            The latest news, articles and resources, sent to your inbox weekly.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 p-3 text-sm outline-none rounded-lg border border-gray-300 bg-transparent dark:text-gray-200 dark:border-gray-500"
            />

            <button className="bg-primary text-white rounded-lg px-6 py-3 hover:opacity-90 transition-all">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>

      <hr className="border-gray-300 my-8 dark:border-gray-600" />

      <motion.div
        initial={{ opacity: 0}}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="pb-6 text-sm text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4"
      >
        <p>© 2026 Agency AI. All rights reserved.</p>

        <div className="flex items-center gap-4">
          <img
            src={assets.facebook_icon}
            alt="Facebook"
            className="cursor-pointer hover:scale-110 transition-all"
          />

          <img
            src={assets.instagram_icon}
            alt="Instagram"
            className="cursor-pointer hover:scale-110 transition-all"
          />

          <img
            src={assets.linkedin_icon}
            alt="LinkedIn"
            className="cursor-pointer hover:scale-110 transition-all"
          />

          <img
            src={assets.twitter_icon}
            alt="Twitter"
            className="cursor-pointer hover:scale-110 transition-all"
          />
        </div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
