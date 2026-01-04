import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "../styles/pages.css";

function Register() {
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    category: "Student",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      formRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    if (!formData.name || !formData.email || !formData.phone || !formData.city) {
      alert("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);

    // ✅ 1. Lead submission (NON-BLOCKING)
    fetch("/api/submit-lead.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...formData, source: "Webinar" }),
    }).catch(() => {});

    try {
      // ✅ 2. Try creating Razorpay order
      const orderRes = await fetch("/api/create-order.php", {
        method: "POST",
      });

      if (!orderRes.ok) throw new Error("Order API failed");

      const orderData = await orderRes.json();

      // ✅ 3. Open Razorpay WITH order ID
      openRazorpayCheckout(orderData.id);

    } catch {
      // ✅ 4. FALLBACK — open Razorpay WITHOUT order
      openRazorpayCheckout();
    }
  };

  const openRazorpayCheckout = (orderId = null) => {
    const options = {
      key: "rzp_live_RrsbUxh5OkTkSb",
      amount: 9900,
      currency: "INR",
      name: "AS Growth Media",
      description: "Webinar Booking",

      ...(orderId && { order_id: orderId }),

      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },

      handler: function () {
        navigate("/thank-you");
      },

      modal: {
        ondismiss: function () {
          setIsSubmitting(false);
        },
      },

      theme: { color: "#F37254" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <motion.section
      className="register section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      ref={formRef}
    >
      <h2 className="title">Book Your Webinar Seat @ ₹99</h2>

      <form className="register-form" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email ID"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Mobile Number (WhatsApp On)"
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

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option>Student</option>
          <option>Housewife</option>
          <option>Job Seeker</option>
          <option>Business Owner</option>
          <option>Working Professional</option>
        </select>

        <button
          type="button"
          className="btn-primary"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Proceed to Pay ₹99"}
        </button>
      </form>
    </motion.section>
  );
}

export default Register;
