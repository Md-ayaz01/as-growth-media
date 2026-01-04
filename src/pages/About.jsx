import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import "../styles/pages.css";

import aboutImg from "../assets/about.jpg"; // ← Add your image here

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      aboutRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <motion.section
      className="about section about-wrapper"
      data-scroll-section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="about-grid">

        {/* LEFT SIDE CONTENT */}
        <div className="about-content" ref={aboutRef}>
          <h2 className="title">Who Am I?</h2>

          <p className="subtitle">
            My name is <strong>Asiya Sarfaraz</strong>.  
            I am a Digital Creator, Certified Trainer, and Business Owner.
          </p>

          <p className="subtitle">
            Since 2018, I have been running my clothing brand <strong>Taha Fashion Surat</strong>, 
            officially registered on IndiaMART and Google, with a strong 5.6 rating.  
            Over the years, I have served clients in <strong>15+ countries</strong>.
          </p>

          {/* FOUNDER STATS */}
          <div className="founder-stats">
            <div className="stat-box">
              <h3>2018</h3>
              <p>Business Since</p>
            </div>

            <div className="stat-box">
              <h3>15+</h3>
              <p>Countries Served</p>
            </div>

            <div className="stat-box">
              <h3>5.6★</h3>
              <p>Google & IndiaMART Rating</p>
            </div>

            <div className="stat-box">
              <h3>Multi-Skill</h3>
              <p>Digital Strategist</p>
            </div>
          </div>

          <p className="subtitle">
            Along with being a business owner, I am a <strong>multi-skilled Digital Strategist</strong>, helping brands and individuals grow their digital presence.
          </p>

          <h3 className="about-subtitle">My Expertise</h3>

          <ul className="about-list">
            <li>Meta Ads & Digital Marketing Expert</li>
            <li>Instagram & LinkedIn Strategy Specialist</li>
            <li>Content Creation & Growth Consultant</li>
            <li>Brand Positioning & Marketing Solutions</li>
          </ul>

          <p className="subtitle">
            My focus is simple —  
            to make digital growth <strong>practical, clear, and result-oriented</strong>.
          </p>

          <p className="subtitle">
            I help <strong>students, homemakers, job seekers, creators, and business owners</strong>
              enhance their online presence and develop practical digital skills.
          </p>

          <h3 className="about-subtitle">My Mission</h3>

          <p className="subtitle">
            To empower people with <strong>practical digital skills</strong> that help them grow
            and create opportunities online.  
            I believe in <strong>clarity, honesty, and strategies that actually work</strong>.
          </p>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="about-image-box">
          <img src={aboutImg} alt="About Me" className="about-image" />
        </div>

      </div>
    </motion.section>
  );
}

export default About;
