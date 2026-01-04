import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import "../styles/pages.css";
import coachImg from "../assets/coach.jpg";

function CoursePage() {
  const formRef = useRef(null);

  const [registered, setRegistered] = useState(false);
  const [isPaying, setIsPaying] = useState(false); // ✅ initially not paying
  const [paid, setPaid] = useState(false); // ✅ track payment

  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const whatsappGroup = "https://wa.me/919875270722";

  useEffect(() => {
    gsap.fromTo(
      formRef.current,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.4, ease: "power4.out" }
    );
  }, []);

  // ✅ update isPaying when paid changes
  useEffect(() => {
    if (paid) {
      setIsPaying(false);
    }
  }, [paid]);

  /* ================= REGISTER (LEAD CAPTURE) ================= */
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!lead.name || !lead.email || !lead.phone || !lead.course) {
      alert("Please fill all details");
      return;
    }

    fetch("/api/submit-lead.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        course: lead.course,
        source: "Course Page",
      }),
    }).catch(() => {});

    setRegistered(true);
  };

  /* ================= RAZORPAY ================= */
  const openRazorpay = (orderId = null) => {
    const options = {
      key: "rzp_live_RrsbUxh5OkTkSb",
      amount: 99900, // ₹999
      currency: "INR",
      name: "AS Growth Media",
      description: "Instagram Growth Course",
      ...(orderId && { order_id: orderId }),

      handler: function () {
  setPaid(true); // ✅ mark payment success
  window.location.href = "https://asgrowthmedia.com/thank-you.html";
},


      modal: {
        ondismiss: function () {
          setIsPaying(false); // stop processing if modal closed
        },
      },

      theme: { color: "#F37254" },
    };

    new window.Razorpay(options).open();
  };

  const startPayment = async () => {
    if (isPaying) return; // prevent double-click
    setIsPaying(true);

    try {
      const res = await fetch("/api/create-order.php", { method: "POST" });
      if (!res.ok) throw new Error("Order failed");
      const order = await res.json();
      openRazorpay(order.id);
    } catch {
      openRazorpay(null); // fallback if order creation fails
    }
  };

  return (
    <motion.section
      className="course section premium-course"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      ref={formRef}
    >
      {/* ===== GLOBAL OFFER ===== */}
      <div className="global-offer-banner">
        🎉 NEW YEAR OFFER — Limited Time Only
      </div>

      <section className="content-box premium-wrapper">
        {/* ===== HERO ===== */}
        <div className="premium-hero">
          <div className="premium-hero-text">
            <h1>Welcome into AS Growth Media 😍</h1>
            <p className="subtitle">
              Stop scrolling. Start building.
              <br />
              Learn the skills that help you grow your brand, income, and
              authority — the right way.
            </p>
            <p>
              This is not random content.
              <br />
              These courses are built for action, clarity, and results.
            </p>
            <strong>Learn. Implement. Grow.</strong>
          </div>
          <div className="premium-hero-image">
            <img src={coachImg} alt="Coach" />
          </div>
        </div>

        {/* ===== WHY ===== */}
        <div className="premium-section">
          <h2>Why This Course Exists</h2>
          <p>
            The internet is full of free information.
            <br />
            But without direction, it only wastes your time.
          </p>
          <ul className="webinar-list">
            <li>A clear learning roadmap</li>
            <li>Practical, beginner-friendly guidance</li>
            <li>Skills you can actually implement</li>
          </ul>
          <strong>No confusion. No fluff. Only growth.</strong>
        </div>

        {/* ===== LEARNING ===== */}
        <div className="premium-section">
          <h2>📚 What You’ll Learn</h2>
          <ul className="webinar-list">
            <li>Instagram growth strategies</li>
            <li>Content creation that builds authority</li>
            <li>Digital skills for long-term income</li>
            <li>Personal brand building from scratch</li>
          </ul>
          <p>
            Whether you’re a beginner or serious about growth —
            <br />
            this is designed for you.
          </p>
          <strong>
            Choose your course.
            <br />
            Build your skills.
            <br />
            Create your own brand.
          </strong>
        </div>

        {/* ===== BONUSES ===== */}
        <div className="premium-section premium-highlight offer-box">
          <div className="offer-tag">🎉 NEW YEAR OFFER</div>
          <h2>🎁 Free Bonuses You Will Get With This Course</h2>
          <p className="offer-subtitle">
            Total value of <strong>₹10,000+</strong> — absolutely{" "}
            <strong>FREE</strong> 😮😮😮😮
          </p>
          <ul className="webinar-list bonus-list">
            <li>3 Days Learning Challenge 😇</li>
            <li>30 Days Growth Challenge 🤝</li>
            <li>
              Hook ideas according to niche for each and every business
              <span className="price-tag">₹1999</span>
            </li>
            <li>
              Two Video Editing Courses (Mobile + Laptop friendly)
              <span className="price-tag">₹4999</span>
            </li>
            <li>
              Free AI Tools Kit
              <span className="price-tag">₹1999</span>
            </li>
            <li>
              ChatGPT Guide
              <span className="price-tag">₹999</span>
            </li>
            <li>WhatsApp Community Access</li>
          </ul>
          <div className="limited-offer">
            ⏳ Offer available for <strong>limited time only</strong>
          </div>
        </div>

        {/* ===== TESTIMONIALS ===== */}
        <div className="premium-section">
          <h2>💬 What Learners Are Saying</h2>
          <div className="testimonial-grid premium-testimonials">
            <div className="testimonial-card">
              <p>
                “Main Instagram chalata tha, par mujhe honestly kuch samajh nahi
                aata tha. Yahan simple language me samjhaya gaya hai.”
              </p>
              <span>— Neha, Delhi</span>
            </div>
            <div className="testimonial-card">
              <p>
                “Main sirf post daal deta tha bina samjhe. Ab mujhe pata hai post
                karne se pehle sochna kya hota hai.”
              </p>
              <span>— Ritika, Mumbai</span>
            </div>
            <div className="testimonial-card">
              <p>
                “Ab dheere-dheere clear ho raha hai ki Instagram pe kaam kaise
                hota hai.”
              </p>
              <span>— Amit, Pune</span>
            </div>
          </div>
        </div>

        {/* ===== REGISTER / PAYMENT ===== */}
        {!registered ? (
          <div className="premium-cta">
            <h2>📝 Register to Continue</h2>
            <form className="lead-form" onSubmit={handleRegister}>
              <input
                type="text"
                placeholder="Full Name"
                value={lead.name}
                onChange={(e) =>
                  setLead({ ...lead, name: e.target.value })
                }
              />
              <input
                type="email"
                placeholder="Email"
                value={lead.email}
                onChange={(e) =>
                  setLead({ ...lead, email: e.target.value })
                }
              />
              <input
                type="tel"
                placeholder="WhatsApp Number"
                value={lead.phone}
                onChange={(e) =>
                  setLead({ ...lead, phone: e.target.value })
                }
              />
              <select
                value={lead.course}
                onChange={(e) =>
                  setLead({ ...lead, course: e.target.value })
                }
              >
                <option value="">Select Course</option>
                <option value="instagram">Instagram Growth Course</option>
                <option value="linkedin">LinkedIn Growth Course</option>
              </select>
              <button className="btn-primary premium-btn">
                Continue →
              </button>
            </form>
          </div>
        ) : (
          <div className="premium-cta">
            <h2>🚀 Start Your Learning Journey</h2>
            <button
              className="btn-primary premium-btn"
              onClick={startPayment}
              disabled={isPaying}
            >
              {isPaying
                ? "Processing..."
                : "Instagram Growth Course @ ₹999"}
            </button>
            <p className="premium-trust">
              🔒 Secure Payment • Instant Access • Lifetime Value
            </p>
          </div>
        )}
      </section>
    </motion.section>
  );
}

export default CoursePage;
