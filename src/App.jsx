import React, { useEffect, useRef, useState } from "react";
import Navbar from "./Components/Navbar.jsx";
import Hero from "./Components/Hero.jsx";
import TrustedBy from "./Components/TrustedBy.jsx";
import Services from "./Components/Services.jsx";
import OurWork from "./Components/OurWork.jsx";
import Team from "./Components/Team.jsx";
import Contact from "./Components/Contact.jsx";
import { Toaster } from "react-hot-toast";
import Footer from "./Components/Footer.jsx";

const App = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  const [cursorVisible, setCursorVisible] = useState(false);

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleMouseEnter = () => {
      setCursorVisible(true);
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    let animationFrame;

    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.04;
      position.current.y += (mouse.current.y - position.current.y) * 0.04;

      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x - 6}px, ${mouse.current.y - 6}px, 0)`;

        outlineRef.current.style.transform = `translate3d(${position.current.x - 20}px, ${position.current.y - 20}px, 0)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
  );

  return (
    <div className="dark:bg-black relative">
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Team />
      <Contact />
      <Footer theme={theme} />

      <div
        ref={outlineRef}
        className={`fixed custom-cursor top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999] transition-opacity duration-300 ${
          cursorVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={dotRef}
        className={`custom-cursor fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-[9999] transition-opacity duration-300 ${
          cursorVisible ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default App;
