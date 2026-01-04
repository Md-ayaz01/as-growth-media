import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import "../styles/pages.css";

import t1 from "../assets/t1.mp4";
import t2 from "../assets/t2.mp4";
import t3 from "../assets/t3.mp4";
import t4 from "../assets/t4.mp4";
import webinarImg from "../assets/webinar.jpg";

// ✅ CORRECT GOOGLE APPS SCRIPT URL
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxRsb6hw3P71COf57JAGo4F_wMIIr0BLdyuFqx3No6kb8tGSW4vsZsIYald201EX-DZ/exec";

function Affiliate() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    age: "18-25",
    status: "Housewife",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ✅ MOBILE SCROLL RE-FIX (ADDED ONLY)
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }, 150); // mobile reflow delay

      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.city) {
      alert("Please fill all fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "Affiliate Page",
          timestamp: new Date().toISOString(),
        }),
      });

      setIsSubmitted(true);

      // ✅ KEEPING YOUR ORIGINAL SCROLL
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      localStorage.setItem("lead_name", formData.name);
      localStorage.setItem("lead_phone", formData.phone);
      localStorage.setItem("lead_city", formData.city);
      localStorage.setItem("lead_age", formData.age);
      localStorage.setItem("lead_status", formData.status);
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const testimonials = [t1, t2, t4];
  const whatsappLink = "https://chat.whatsapp.com/CqqklQzKtEn9wZAYQx2DTj";

  return (
    <motion.section
      className="webinar section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="webinar-container">
        <div className="webinar-content">
          {/* ================= FORM / THANK YOU ================= */}
          {isSubmitted ? (
            <div className="content-box highlight thank-you-box">
              <h1>🎉 Thank You, {formData.name}!</h1>
              <p>Your Free Skill Guidance registration is successful ✅</p>
              <p>
                Click below to join our WhatsApp group and get your guidance
                immediately:
              </p>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <button className="btn-primary">
                  💬 Join WhatsApp Group Now
                </button>
              </a>
            </div>
          ) : (
            <>
              {/* HEADER */}
              <h1 className="webinar-main-title">
                💼 Work From Home Opportunity
              </h1>

              <p className="webinar-subtitle">
                Thousands of housewives are earning from home upto 30k using only
                a mobile phone. No office, no experience needed — you can start
                today with proper guidance.
              </p>

              {/* HERO */}
              <div className="content-box webinar-hero">
                <video src={t3} controls playsInline className="hero-video" />
                <img
                  src={webinarImg}
                  alt="Webinar Preview"
                  className="hero-image"
                />
              </div>

              {/* PAIN POINTS */}
              <div className="content-box highlight">
                <h2>🔴 Personal Identity & Growth</h2>
                <ul className="webinar-list">
                  <li>You studied… but your identity became only “the one who manages the house”</li>
                  <li>Your intelligence never got a real platform</li>
                  <li>You are called responsible, not powerful</li>
                  <li>Your life moved according to others’ comfort, not your potential</li>
                </ul>
              </div>

              <div className="content-box">
                <h2>🟠 Time & Opportunity</h2>
                <ul className="webinar-list">
                  <li>You are busy all day, yet no one considers it “work”</li>
                  <li>You cannot go for a job — your home situation doesn’t allow it</li>
                  <li>Fixed working hours don’t fit your life</li>
                  <li>You have time… but not for your own future</li>
                </ul>
              </div>

              <div className="content-box highlight">
                <h2>🟡 Career & Confidence</h2>
                <ul className="webinar-list">
                  <li>You left your career for your family</li>
                  <li>The resume gap broke your confidence</li>
                  <li>You want to learn new skills, but fear holds you back</li>
                  <li>You are capable — yet you started underestimating yourself</li>
                </ul>
              </div>

              <div className="content-box">
                <h2>🟢 Financial Growth & Freedom</h2>
                <ul className="webinar-list">
                  <li>Asking before spending makes you feel small inside</li>
                  <li>Guilt comes before spending on yourself</li>
                  <li>Even ₹5,000 extra a month could change your life</li>
                  <li>Lack of income slowly silences your voice</li>
                </ul>
              </div>

              <div className="content-box highlight">
                <h2>🔵 Emotional Wellbeing</h2>
                <ul className="webinar-list">
                  <li>Seeing others grow hurts more than it inspires</li>
                  <li>“I wish I could become something too…”</li>
                  <li>You are tired — not of life, but of being stuck</li>
                  <li>You fear: “What if I fail again?”</li>
                </ul>
              </div>

              {/* SOLUTION */}
              <div className="content-box">
                <h2>A New Path Where:</h2>
                <ul className="webinar-list">
                  <li>✅ You can learn new digital skills</li>
                  <li>✅ You can work from home</li>
                  <li>✅ You can use only your mobile</li>
                  <li>✅ You can follow a guided system</li>
                  <li>✅ You can slowly build income</li>
                </ul>
              </div>

              {/* OFFER */}
              <div className="content-box highlight">
                <h2>🎁 What You Will Get For FREE:</h2>
                <ul className="webinar-list">
                  <li>✅ Free Skill Discovery Guidance</li>
                  <li>✅ Free Work-From-Home Direction</li>
                  <li>✅ Free Beginner Digital Roadmap</li>
                  <li>✅ Free Personal Growth Orientation</li>
                </ul>
                <p className="offer-worth">
                  (Worth ₹1,999 — Today You Get It 100% FREE)
                </p>
              </div>

              {/* FORM */}
              <div className="content-box highlight">
                <h2 className="form-title">
                  Start Your Free Skill Journey From Home
                </h2>
                <p className="form-subtitle">
                  Register now to receive your Free Skill Discovery Guidance +
                  Work-From-Home Direction
                </p>

                <form className="register-form" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Mobile Number (WhatsApp Active)"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    required
                    value={formData.city}
                    onChange={handleChange}
                  />

                  <select name="age" value={formData.age} onChange={handleChange}>
                    <option>18-25</option>
                    <option>26-35</option>
                    <option>36-45</option>
                    <option>45+</option>
                  </select>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option>Housewife</option>
                    <option>Student</option>
                    <option>Working Professional</option>
                    <option>Job Seeker</option>
                  </select>

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Submitting..."
                      : "👉 Unlock My Free Guidance"}
                  </button>

                  <p className="privacy">
                    ✅ Your information is completely safe.
                  </p>
                </form>
              </div>
            </>
          )}

          {/* YOUTUBE VIDEO */}
          <div className="content-box">
            <h2>🎯 Complete Earning Roadmap Video</h2>
            <iframe
              width="100%"
              height="420"
              src="https://www.youtube.com/embed/qbsjB-Oe7Og"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>

          {/* TESTIMONIALS */}
          <section className="section fade-up webinar-testimonials">
            <h2 className="section-title">🔥 Success Testimonials</h2>

            <div
              className="testimonial-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "20px",
              }}
            >
              {testimonials.map((video, index) => (
                <div
                  key={index}
                  className="testimonial-card"
                  style={{
                    background: "#111",
                    padding: "10px",
                    borderRadius: "12px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <video
                    src={video}
                    controls
                    playsInline
                    style={{ width: "100%", borderRadius: "10px" }}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* WHATSAPP BUTTON */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
      >
        💬
      </a>
    </motion.section>
  );
}

export default Affiliate;
