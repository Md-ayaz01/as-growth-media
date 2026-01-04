import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/pages.css";
import webinarImg from "../assets/webinar.jpg";

function Webinar() {
  return (
    <motion.section
      className="webinar section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="webinar-container">

        {/* ================= HERO ================= */}
        <div className="webinar-content">
          <h1 className="webinar-main-title">
            STOP Wasting Money on Leads & Ads!  
            Grow Your Affiliate / Digital Business —  
            WITHOUT Leads • WITHOUT Ads • WITHOUT Budget
          </h1>

          <h3 className="webinar-warning">
            No need to buy leads, no need to spend on ads —  
            Your business will scale with the SYSTEM! 🔥
          </h3>

          {/* CTA -> Redirect to Register */}
          <Link to="/register">
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="btn-primary">
              Book Your Seat Now @ Just ₹99 →
            </motion.button>
          </Link>

          {/* WHO FOR */}
          <div className="webinar-box">
            <h2>Perfect For:</h2>
            <p>✅ Students</p>
            <p>✅ Housewives</p>
            <p>✅ Job Seekers</p>
            <p>✅ Beginners</p>
            <p>✅ IDigitalPreneur Partners</p>
          </div>

          {/* PROBLEM SECTION */}
          <div className="webinar-box highlight">
            <h2>Are you facing these problems?</h2>
            <p>❌ Even after buying leads, no sales</p>
            <p>❌ Ads waste money</p>
            <p>❌ Exhausted from constant follow-ups</p>
            <p>❌ People see messages but don’t reply</p>
            <p>❌ Relying on knowledge only, no system</p>

            <p className="emphasized">👉 This webinar is a game-changer for you.</p>
          </div>

          {/* SOLUTION SECTION */}
          <div className="webinar-box">
            <h2>What You Will Learn in This Webinar:</h2>
            <p>✅ How to run Affiliate business without Leads</p>
            <p>✅ How to build trust without Ads</p>
            <p>✅ How to get daily enquiries through content</p>
            <p>✅ Auto Sales via WhatsApp / Instagram</p>
            <p>✅ Step-by-step system for beginners</p>
            <p>✅ Copy-paste templates + working strategies</p>
          </div>

          {/* BIG PROMISE */}
          <div className="webinar-box highlight">
            <h2>Business will run with SYSTEM, not chasing 🔥</h2>
            <p>No more constant DMs, no more running after people.  
            Your prospects will come to you.</p>
          </div>

          {/* 7 POINTS */}
          <div className="webinar-box">
            <h2>7 Powerful Learning Points</h2>
            <p>1️⃣ Digital Business New Age System</p>
            <p>2️⃣ Sales Funnel without Leads</p>
            <p>3️⃣ Real Growth Strategy without Ads</p>
            <p>4️⃣ Affiliate Earning Model Explained</p>
            <p>5️⃣ Free Traffic → Paid Income</p>
            <p>6️⃣ Content + Trust + Sales Formula</p>
            <p>7️⃣ Beginner to Pro Roadmap</p>
          </div>

          {/* TRAINER */}
          <div className="webinar-box">
            <h2>Your Mentor – Asiya Sarfaraz</h2>
            <p>Founder – AS Growth Media</p>
            <p>Certified Digital Trainer</p>
            <p>Worked With 100+ Students & Businesses</p>
            <p>Known for Clear, Simple & Result Driven Teaching</p>
          </div>

          {/* WHO SHOULD JOIN */}
          <div className="webinar-box">
            <h2>Who Should Join?</h2>
            <p>✅ People with no budget</p>
            <p>✅ People afraid of Ads</p>
            <p>✅ People who want income from followers</p>
            <p>✅ People who want Work From Home Income</p>
            <p>✅ People serious about IDP income</p>
          </div>

          {/* PRICE & OFFER */}
          <div className="webinar-box highlight">
            <h2>Webinar Price & Offer</h2>
            <p>Actual Value: ₹999</p>
            <p className="discount">Today Only: ₹99 🔥</p>
            <p>⏳ Limited Time Offer</p>
            <p>🎯 Limited Seats Only</p>
          </div>

          {/* FINAL CTA -> Redirect to Register */}
          <div className="webinar-cta">
            <h2>This Webinar Will Change Your Business Forever.</h2>
            <p>If you don’t book today — tomorrow you will face the same confusion & zero results.</p>

            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                BOOK MY WEBINAR SEAT @ ₹99
              </motion.button>
            </Link>

            <p>✔ Beginner Friendly ✔ Real System ✔ Actionable Strategy ✔ Live Q&A</p>
          </div>
        </div>

        {/* ================= IMAGE ================= */}
        <motion.div
          className="webinar-image"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img src={webinarImg} alt="Webinar Preview" />
        </motion.div>

      </div>
    </motion.section>
  );
}

export default Webinar;
