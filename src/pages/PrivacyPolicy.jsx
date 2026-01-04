import React from "react";
import "../styles/pages.css"; // Global shared styles

function PrivacyPolicy() {
  return (
    <div className="page-container privacy-page">
      <div className="content-wrapper">
        <h1 className="page-title">Privacy Policy – AS Growth Media</h1>

        <p className="updated-date">Last Updated: December 2025</p>

        <p>
          AS Growth Media (“we”, “our”, “us”) is committed to protecting your privacy.
          This Privacy Policy explains how we collect, use, and safeguard your personal
          information when you use our website and services.
        </p>

        <h2>1. Information We Collect</h2>
        <ul>
          <li>Name</li>
          <li>Email Address</li>
          <li>Phone Number</li>
          <li>Address</li>
          <li>Payment details (processed securely through third-party gateways)</li>
          <li>Business information (if you apply for our services)</li>
          <li>Website usage data (IP, browser, device, etc.)</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To provide and manage our services</li>
          <li>To process secure payments</li>
          <li>To contact you regarding updates or services</li>
          <li>To improve user experience and website performance</li>
          <li>For marketing, ads, and remarketing campaigns</li>
          <li>To offer customer support</li>
        </ul>

        <h2>3. Data Security</h2>
        <p>
          We implement strong security measures to protect your data. All sensitive
          transactions are processed securely, and we never store card/UPI details.
        </p>

        <h2>4. Sharing of Information</h2>
        <p>We DO NOT sell, rent, or trade your information.</p>
        <p>We only share your data:</p>
        <ul>
          <li>With trusted service providers (hosting, marketing, payment gateways)</li>
          <li>Where legally required by authorities</li>
        </ul>

        <h2>5. Cookies</h2>
        <p>
          We use cookies to enhance user experience, analytics, and advertising.
          You may disable cookies from your browser settings anytime.
        </p>

        <h2>6. Third-Party Links</h2>
        <p>
          Our site may contain links to external websites. We are not responsible
          for their content or privacy practices.
        </p>

        <h2>7. Your Rights</h2>
        <p>You may request:</p>
        <ul>
          <li>Access to your personal data</li>
          <li>Correction of inaccurate data</li>
          <li>Deletion of your data</li>
          <li>Withdrawal of consent</li>
        </ul>

        <h2>8. Children’s Privacy</h2>
        <p>
          Our services are not intended for children under 13. We do not knowingly
          collect data from minors.
        </p>

        <h2>9. Updates to This Policy</h2>
        <p>
          We may update this Privacy Policy at any time. New changes will be posted
          on this page.
        </p>

        <h2>10. Contact Us</h2>
        <p>
          <strong>AS Growth Media</strong><br />
          Email: <a href="mailto:info@asgrowthmedia.in">info@asgrowthmedia.in</a><br />
          Surat, Gujarat, India
        </p>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
