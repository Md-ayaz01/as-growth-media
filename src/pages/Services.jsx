import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import "../styles/services.css";

function Services() {
  const cardRefs = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      cardRefs.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.25,
        ease: "power3.out",
      }
    );
  }, []);

  const services = [
    {
      name: "Social Media Management",
      features: [
        "Complete Social Media Audit",
        "Profile Optimization",
        "Content Strategy & Calendar",
        "High-Quality Graphic Designing",
        "Reels Editing & Trending Strategy",
        "Hashtag & Caption Optimization",
        "Audience Growth Strategy",
        "Weekly Insights & Analytics",
        "Monthly Progress Report",
        "Dedicated Account Manager",
      ],
    },
    {
      name: "Website & Landing Page Development",
      features: [
        "Premium UI/UX Design",
        "Fast & Responsive Websites",
        "SEO-Optimized Pages",
        "Landing & Sales Pages",
        "Smooth Animations & Interactivity",
        "Security & Performance Optimization",
        "Support & Maintenance Guidance",
      ],
    },
    {
      name: "Branding & Creative Identity",
      features: [
        "Logo Design & Brand Guidelines",
        "Typography & Color Palette",
        "Social Media Branding Pack",
        "Business Card & Letterhead",
        "Complete Visual Identity System",
      ],
    },
    {
      name: "Meta & Google Ads Services",
      features: [
        "Ad Campaign Setup & Planning",
        "Target Audience Research",
        "High-Converting Ad Creatives",
        "Budget Optimization",
        "Retargeting Setup",
        "Weekly Monitoring & Reporting",
        "Conversion Tracking Setup",
      ],
    },
    {
      name: "App & Digital Tools Solutions",
      features: [
        "Mobile App & Web Application Support",
        "User-Friendly Interface Design",
        "Backend Setup & API Integration",
        "Push Notification & User Engagement Support",
        "Admin Panel & Dashboard Setup",
        "Deployment & Go-Live Assistance",
      ],
    },
    {
      name: "AI-Powered Digital Solutions",
      features: [
        "Intelligent Chatbot Setup for Support & Sales",
        "Automated Workflow Assistance",
        "Data Analysis & Reporting Systems",
        "Integration with Business Tools",
        "Voice & Messaging Automation Support",
        "Custom Business Solution Development",
      ],
    },
  ];

  return (
    <motion.section
      className="services-section"
      id="services"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="services-title">Our Premium Digital Services</h2>

      <div className="services-grid">
        {services.map((service, i) => (
          <motion.div
            key={i}
            className="service-card"
            ref={(el) => (cardRefs.current[i] = el)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <h3 className="service-name">{service.name}</h3>

            <ul className="service-features">
              {service.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Services;
