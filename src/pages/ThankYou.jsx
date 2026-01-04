import { motion } from "framer-motion";
import "../styles/pages.css";

function ThankYou() {
  const whatsappGroupLink = "https://wa.me/919875270722";

  return (
    <motion.section
      className="thankyou section"
      data-scroll-section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="title">🎉 Seat Booked Successfully!</h2>

      <p className="subtitle">
        Congrats! Tumhara ₹99 Webinar Seat Confirm ho chuka hai ✅
      </p>

      <div className="instructions">
        <h4>⚠ Important Instructions:</h4>
        <ul>
          <li>✅ WhatsApp message check karna</li>
          <li>✅ Group join karna mandatory hai</li>
          <li>✅ Webinar se pehle reminder aayega</li>
          <li>✅ Seat transferable nahi hai</li>
        </ul>
      </div>

      <p className="final-line">
        Ab tum officially <strong>Without Leads & Without Ads Business System</strong> ke part ban chuke ho 🔥
      </p>

      <a href={whatsappGroupLink} target="_blank" rel="noreferrer">
        <button className="btn-primary">👉 Join WhatsApp Group Now</button>
      </a>
    </motion.section>
  );
}

export default ThankYou;
