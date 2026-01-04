import { Link } from "react-router-dom";
import "../styles/pages.css";
import logo from "../assets/logo.png";

function Home() {
  return (
    <div className="home-container">

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-particles">
          {[...Array(40)].map((_, i) => (
            <span key={i} className="particle"></span>
          ))}
        </div>

        <div className="logo-ring-wrapper">
          <span className="ring r1"></span>
          <span className="ring r2"></span>
          <span className="ring r3"></span>
          <span className="ring r4"></span>
          <img src={logo} alt="AS Growth Media" className="logo-center" />
        </div>

        <h1 className="hero-title">
          AS Growth Media – Digital Marketing & Business Solutions
          <p className="hero-title-subtext">
            AS Growth Media provides digital marketing solutions, business growth support,
            and online services to help professionals and businesses enhance their online presence.
            All services are delivered digitally, ensuring a smooth and reliable experience.
          </p>
        </h1>

        <p className="hero-tagline">Your Online Growth Partner</p>

        <div className="hero-buttons">
          <Link to="/contact">
            <button className="btn-primary">Book Free Strategy Call</button>
          </Link>
          <Link to="/services">
            <button className="btn-secondary">View Our Services</button>
          </Link>
        </div>
      </section>

      <div className="section-space"></div>

      {/* ================= INTRO ================= */}
      <section className="section fade-up">
        <h2 className="section-title">Digital Growth Starts With the Right Identity</h2>
        <p className="section-text">
          AS Growth Media helps individuals and businesses build a strong presence in the digital world.
          We focus on personal branding, content creation, design, marketing, and smart systems to create long-term growth.
        </p>
      </section>

      <div className="section-space"></div>

      {/* ================= WHO THIS IS FOR ================= */}
      <section className="section fade-up">
        <h2 className="section-title">We Work With</h2>
        <div className="vertical-list">
          <p>• Small Business Owners</p>
          <p>• Coaches, Trainers & Educators</p>
          <p>• Homemakers exploring online work</p>
          <p>• Students & Freelancers</p>
          <p>• Local service providers & startups</p>
        </div>
        <p className="section-text">
          If you have a skill, service, or business — we help you grow it digitally.
        </p>
      </section>

      <div className="section-space"></div>

      {/* ================= SERVICES ================= */}
      <section className="section fade-up">
        <h2 className="section-title">Our Core Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Personal Branding</h3>
            <p>Instagram & LinkedIn optimization, authority content, audience trust, and visibility growth.</p>
          </div>

          <div className="service-card">
            <h3>Content Creation</h3>
            <p>Reels strategy, hooks, scripts, planning, and execution for business growth.</p>
          </div>

          <div className="service-card">
            <h3>Graphic Designing</h3>
            <p>Brand identity, banners, ads, social media creatives, and visual branding.</p>
          </div>

          <div className="service-card">
            <h3>Video Editing</h3>
            <p>Reels, YouTube edits, ad videos, subtitles, transitions, and branding.</p>
          </div>

          <div className="service-card">
            <h3>Social Media Management</h3>
            <p>Content calendar planning, engagement strategies, and organic growth support.</p>
          </div>

          <div className="service-card">
            <h3>Meta Ads & Lead Generation</h3>
            <p>Lead campaigns, targeted ads, audience research, and scalable growth strategies.</p>
          </div>

          <div className="service-card">
            <h3>Website Development</h3>
            <p>Business websites, landing pages, and mobile-friendly digital platforms.</p>
          </div>

          <div className="service-card">
            <h3>App & Dashboard Solutions</h3>
            <p>Mobile apps and dashboards for business, learning, and engagement purposes.</p>
          </div>

          <div className="service-card">
            <h3>Sales & Automation Support</h3>
            <p>Digital systems to manage leads, customer engagement, and growth activities effectively.</p>
          </div>
        </div>
      </section>

      <div className="section-space"></div>

      {/* ================= ABOUT BRANDING ================= */}
      <section className="section fade-up">
        <h2 className="section-title">Your Personal Brand Drives Your Business</h2>
        <p className="section-text">
          People trust people before products. Personal branding accelerates trust, authority, and business growth.
          We help you create a clear and powerful digital identity.
        </p>
      </section>

      <div className="section-space"></div>

      {/* ================= SMALL BUSINESS ================= */}
      <section className="section fade-up">
        <h2 className="section-title">From Small Business to Strong Online Presence</h2>
        <p className="section-text">
          Whether you run a shop, provide services, sell courses, or run an agency — we help you scale digitally through content, ads, and smart systems.
        </p>
      </section>

      <div className="section-space"></div>

      {/* ================= PROCESS ================= */}
      <section className="section fade-up">
        <h2 className="section-title">How Our Process Works</h2>
        <div className="vertical-list">
          <p>1️⃣ Brand & market clarity</p>
          <p>2️⃣ Profile & content setup</p>
          <p>3️⃣ Website/App & funnel system</p>
          <p>4️⃣ Organic + paid growth</p>
          <p>5️⃣ Lead conversion & scaling</p>
        </div>
      </section>

      <div className="section-space"></div>

      {/* ================= WHY US ================= */}
      <section className="section fade-up">
        <h2 className="section-title">Why AS Growth Media</h2>
        <div className="vertical-list">
          <p>• Clear strategy-based growth</p>
          <p>• Personal support & transparent process</p>
          <p>• Perfect for beginners & small brands</p>
          <p>• Long-term digital systems</p>
          <p>• Focus on real business results</p>
        </div>
      </section>

      <div className="section-space"></div>

      {/* ================= ABOUT ================= */}
      <section className="section fade-up">
        <h2 className="section-title">About AS Growth Media</h2>
        <p className="section-text">
          AS Growth Media is a digital growth agency specializing in personal branding, small business scaling, graphic designing, video editing, website & app solutions.
          We combine content, branding, and marketing to create stable and scalable digital growth.  
          <b>Many individuals and small business owners have leveraged our digital programs to grow their online presence and revenue potential.</b>
        </p>
      </section>

      <div className="section-space"></div>

      {/* ================= FINAL CTA ================= */}
      <section className="section fade-up final-cta">
        <h2 className="section-title">Ready to Build Your Brand & Grow Your Business Online?</h2>
        <div className="hero-buttons">
          <Link to="/contact">
            <button className="btn-primary">Book Your Free Strategy Call</button>
          </Link>
          <Link to="/services">
            <button className="btn-secondary">Start Your Digital Growth Journey</button>
          </Link>
        </div>
      </section>

      <div className="section-space"></div>

      {/* ================= WHATSAPP BUTTON ================= */}
      <a
        href="https://wa.me/919875270722"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
      >
        💬
      </a>

    </div>
  );
}

export default Home;
