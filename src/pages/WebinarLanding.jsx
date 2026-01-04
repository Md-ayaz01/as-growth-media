import { Link } from "react-router-dom";
import webinarImg from "../assets/webinar.jpg";
import "../styles/pages.css";

// Testimonial images
import testimonial1Img from "../assets/testimonial1.jpg";
import testimonial2Img from "../assets/testimonial2.jpg";
import testimonial3Img from "../assets/testimonial3.jpg";
import testimonial4Img from "../assets/testimonial4.jpg";

function InstagramWebinar() {
  const testimonials = [
    {
      name: "Areesha Noor",
      location: "Bangalore",
      text: "I used to follow many Instagram coaches but never got real clarity. Asiya madam gave me a proper system — what to post, when to post, and how to build an audience. Now I gain 20–30 organic followers daily. Thank you, Asiya ji.",
      image: testimonial1Img,
    },
    {
      name: "Maryam Shaikh",
      location: "Mumbai",
      text: "My page was completely inactive. No likes, no reach. After the training, I understood how to make reels and use hooks — everything became crystal clear. In 3 weeks, my engagement increased 6x. Very simple and easy-to-follow guidance.",
      image: testimonial2Img,
    },
    {
      name: "Zainab Fatima",
      location: "Ahmedabad",
      text: "I am a housewife and thought Instagram was just a waste of time. But the content planning taught by Asiya madam stabilized my growth. I went from 0 to 5K followers, and I couldn't believe it. Now I run my own boutique page.",
      image: testimonial3Img,
    },
    {
      name: "Ayesha Khan",
      location: "Surat",
      text: "I didn’t even know the basics of Instagram. Asiya madam taught me a simple strategy, and in just 15 days, my reach increased 10x. Today, my reels get 2000–3000 views daily, and I got my first brand collaboration. Honestly, this training changed my confidence.",
      image: testimonial4Img,
    },
  ];

  return (
    <section className="webinar section">
      <div className="webinar-container">

        {/* LEFT CONTENT */}
        <div className="webinar-content">

          <h1 className="webinar-main-title">
            Unlock Instagram Growth — Understand the Platform Like Never Before
          </h1>

          <p className="webinar-subtitle">
            A one-time powerful webinar to help you see Instagram not just as an app, 
            but as an opportunity for businesses, homemakers, students, and YOU.
          </p>

          {/* CTA BUTTON -> Redirect to Register */}
          <Link to="/register">
            <button className="btn-primary">Save My Seat →</button>
          </Link>

          {/* Webinar Info Sections */}
          <div className="webinar-box highlight">
            <h2>Why This Webinar Matters</h2>
            <p>Instagram is full of opportunities — you just need the right approach.</p>
            <ul className="webinar-list">
              <li>Posting randomly → No growth</li>
              <li>Following trends without a strategy</li>
              <li>Not knowing your niche</li>
              <li>Not understanding the algorithm</li>
              <li>Not knowing what content to create</li>
            </ul>
            <p>This webinar will fix all of that in one session.</p>
          </div>

          <div className="webinar-box">
            <h2>What Makes This Webinar Different?</h2>
            <p>It’s not another:</p>
            <ul className="webinar-list">
              <li>❌ Motivational talk</li>
              <li>❌ Generic social media advice</li>
              <li>❌ “Post daily and grow” lecture</li>
            </ul>
            <p>This webinar provides:</p>
            <ul className="webinar-list">
              <li>✨ Clarity-based learning</li>
              <li>✨ Real examples</li>
              <li>✨ Proven growth principles</li>
              <li>✨ Practical roadmap</li>
              <li>✨ Step-by-step understanding</li>
            </ul>
          </div>

          <div className="webinar-box highlight">
            <h2>You Will Discover</h2>
            <ul className="webinar-list">
              <li>Why Instagram is the most powerful skill in 2025</li>
              <li>What really grows your Instagram (and what never works)</li>
              <li>The 'Growth Lens' to view Instagram</li>
              <li>How to create content your audience resonates with</li>
              <li>The first step every beginner must take</li>
              <li>How Instagram benefits different people differently</li>
            </ul>
          </div>

          <div className="webinar-box">
            <h2>Who Should Join?</h2>
            <ul className="webinar-list">
              <li>Business owners who want visibility + customers</li>
              <li>Homemakers who want skills, identity, and income</li>
              <li>Students aiming for freelancing + personal branding</li>
              <li>Creators feeling stuck</li>
              <li>Anyone confused about content, niche, or consistency</li>
            </ul>
          </div>

          <div className="webinar-box highlight">
            <h2>About Your Mentor — Asiya Sarfaraz</h2>
            <ul className="webinar-list">
              <li>Certified Instagram Trainer & Strategist</li>
              <li>Meta Ads Expert</li>
              <li>Business Owner | Global Export Experience</li>
              <li>Running Taha Fashion Surat since 2018</li>
              <li>Exported products to 15+ countries</li>
              <li>Expert in content strategy & Instagram growth systems</li>
            </ul>
            <p>Aasya teaches what she has lived — not just learned.</p>
          </div>

          {/* FINAL CTA -> Redirect to Register */}
          <div className="webinar-cta">
            <h2>This Webinar Will Change Your Instagram Forever</h2>
            <p>Seats are limited — join before it closes.</p>
            <Link to="/register">
              <button className="btn-primary">Register for the Live Webinar Now</button>
            </Link>
            <p>✔ Beginner-friendly ✔ Easy to understand ✔ Real strategies ✔ Live Q&A</p>
          </div>

          {/* ================= TESTIMONIALS ================= */}
          <section className="section fade-up webinar-testimonials">
            <h2 className="section-title">What Our Clients Say</h2>
            <div className="testimonial-grid">
              {testimonials.map((t, index) => (
                <div key={index} className="testimonial-card">
                  <img src={t.image} alt={t.name} className="testimonial-img" />
                  <p>{t.text}</p>
                  <strong>— {t.name}, {t.location}</strong>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* RIGHT IMAGE */}
        <div className="webinar-image">
          <img src={webinarImg} alt="Webinar" />
        </div>
      </div>

      {/* ================= WHATSAPP BUTTON ================= */}
      <a
        href="https://wa.me/919875270722"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
      >
        💬
      </a>
    </section>
  );
}

export default InstagramWebinar;
