import { motion } from "framer-motion";
import "../styles/pages.css";

function Contact() {
  return (
    <motion.section
      className="contact section"
      data-scroll-section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="title">Contact Us</h2>
      <p className="subtitle">Reach out to us via Email, WhatsApp, or Phone</p>

      {/* Contact Information */}
      <div className="contact-info">
        <p><strong>Email:</strong> <a href="mailto:info@asgrowthmedia.in">info@asgrowthmedia.in</a></p>
        <p><strong>Phone:</strong> <a href="tel:+919875270722">+91 98752 70722</a></p>
        <p><strong>Location:</strong> Surat, Gujarat, India</p>
      </div>

      {/* Buttons */}
      <div className="contact-buttons">
        <a
          href="mailto:info@asgrowthmedia.in"
          target="_blank"
          rel="noreferrer"
        >
          <button className="btn-primary">Email Us</button>
        </a>

        <a
          href="https://wa.me/+919875270722" 
          target="_blank"
          rel="noreferrer"
        >
          <button className="btn-primary">WhatsApp</button>
        </a>
      </div>
    </motion.section>
  );
}

export default Contact;
