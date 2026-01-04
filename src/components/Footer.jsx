import { motion } from "framer-motion";
import "../styles/pages.css"; // All styles are here

function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="footer-container">

        <p>© {new Date().getFullYear()} AS Growth Media. All rights reserved.</p>

        <div className="footer-links">
          <a href="https://www.facebook.com/share/17nWnfrRbp/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/asiyainstacoach?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/asiya-sarfaraz-4199a4298" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://wa.me/+919875270722" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="https://youtube.com/@asiyasarfaraz22" target="_blank" rel="noreferrer">YouTube</a>
          <a href="https://t.me/+uJZceYfZOH84OWU1" target="_blank" rel="noreferrer">Telegram</a>
          <a href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>
          <a href="/refund-policy" target="_blank" rel="noreferrer">Refund Policy</a>
        </div>

        {/* ⭐ Added Developer Credit */}
        <p className="developer-credit">
          Design & Developed by <strong>HFP Innovations</strong>
        </p>

      </div>
    </motion.footer>
  );
}

export default Footer;
