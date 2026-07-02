import React from "react";
import assets from "../assets/assets";
import Title from "./Title";
import ServiceCard from "./ServiceCard";
import { motion } from "motion/react";

const Services = () => {
  const servicesData = [
    {
      title: "Advertising",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage, and inspire audiences.",
      icon: assets.ads_icon,
    },
    {
      title: "Social Media",
      description:
        "We build engaging social media strategies that grow your brand, increase reach, and drive meaningful interactions.",
      icon: assets.social_icon,
    },
    {
      title: "Content Writing",
      description:
        "We craft compelling content that tells your story, strengthens your brand voice, and connects with your audience.",
      icon: assets.content_icon,
    },
    {
      title: "Digital Marketing",
      description:
        "We create data-driven marketing campaigns that boost visibility, generate leads, and accelerate business growth.",
      icon: assets.marketing_icon,
    },
  ];

  return (
    <>
      <motion.div
        initial="hidden"
        whileInView="visible"
        transition={{ staggerChildren: 0.2 }}
        viewport={{ once: true }}
        id="services"
        className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
      >
        <img
          className="absolute -top-110 -left-70 -z-1 dark:hidden"
          src={assets.bgImage2}
          alt=""
        />

        <Title
          title="How can we help?"
          desc="Fromm strategy to execution, we craft digital solutions that move your business forward"
        />

        {/* 👇 this is the div you're editing */}
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-stretch justify-items-center">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default Services;