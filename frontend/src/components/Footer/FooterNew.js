import React, { useState } from "react";
import "./footerNew.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faTwitter,
  faGoogle,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FaHome, FaEnvelope, FaPhone, FaPrint } from "react-icons/fa";

function FooterNew() {
  const [showModal, setShowModal] = useState(false);

  const OpenModal = () => setShowModal(true);
  const CloseModal = () => setShowModal(false);

  return (
    <>
      <footer>
        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            <li><a href="/farmer">Farmer Section</a></li>
            <li><a href="/seller">Consumer Section</a></li>
            <li><a href="/deliveryman">Delivery Services</a></li>
            <li><a href="/homepage">Cart</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Useful Links</h4>
          <ul>
            <li><a href="/homepage#how-to-use">About Company</a></li>
            <li><a href="#" onClick={OpenModal} style={{
                background: "none",
                color: "#bdb6b6",
                border: "none",
                cursor: "pointer",
                fontSize: "19px",
              }}>Terms & Conditions</a></li>
            <li><a href="/register">Register Now</a></li>
            <li><a href="/homepage">Help</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <p><FaHome className="fas fa-home me-3" /> Hyderabad, Telangana</p>
            <p><FaEnvelope className="fas fa-envelope me-3" /> info@HariyaliHaat.com</p>
            <p><FaPhone className="fas fa-phone me-3" /> +91 834 567 88</p>
            <p><FaPrint className="fas fa-print me-3" /> +91 934 567 89</p>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact Us</h4>
          <div className="links">
            <a href="/" className="icon"><FontAwesomeIcon icon={faFacebook} /></a>
            <a href="/" className="icon"><FontAwesomeIcon icon={faTwitter} /></a>
            <a href="/" className="icon"><FontAwesomeIcon icon={faGoogle} /></a>
            <a href="/" className="icon"><FontAwesomeIcon icon={faInstagram} /></a>
            <a href="/" className="icon"><FontAwesomeIcon icon={faLinkedin} /></a>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
          
            <h2>Terms and Conditions</h2>
            <p>
              {/* Include the terms and conditions content here */}
              <b>Terms and Conditions for Hariyali Haat</b><br/><br/>

              Welcome to Hariyali Haat!<br/> These Terms and Conditions ("Terms") govern your use of our platform, which connects local farmers directly to consumers.<br/> By accessing or using our website, you agree to be bound by these Terms. If you do not agree, please do not use our platform.<br/><br/>

                <b>1. Platform Overview</b><br/>
                Hariyali Haat provides a marketplace where farmers can list their products for sale, and consumers can browse, purchase, and receive goods directly from farmers. We act solely as a facilitator and do not take ownership of any products sold on the platform.<br/><br/>

                <b>2. User Eligibility</b><br/>
                Farmers and consumers must be at least 18 years old to use the platform.
                Users must provide accurate, current, and complete information during registration.<br/><br/>

                <b>3. Account Registration and Security</b><br/>
                Users must create an account to use the platform.
                Users are responsible for maintaining the confidentiality of their login information and all activities under their account.
                Notify Hariyali Haat immediately of any unauthorized use of your account.<br/><br/>

                <b>4. Farmer Obligations</b><br/>
                Farmers must ensure that products listed are accurate, lawful, and meet quality and safety standards.
                All products must be listed with honest descriptions, accurate pricing, and available quantities.
                Farmers are responsible for packaging, shipping, and timely delivery of the products.
                Farmers must comply with all relevant local laws, including food safety and agricultural regulations.<br/><br/>

                <b>5. Consumer Obligations</b><br/>
                Consumers must provide accurate shipping and contact information for orders.
                Consumers are responsible for ensuring timely payment through the platform's payment system.
                Upon receipt of the products, consumers must inspect the goods and report any issues within 2 days.<br/><br/>

                <b>6. Payments and Fees</b><br/>
                Hariyali Haat may charge a service fee or transaction fee, which will be disclosed during the transaction process.
                Payments are processed through a third-party payment processor, and Hariyali Haat is not responsible for any issues arising from the payment process.<br/><br/>

                <b>7. Cancellations, Refunds, and Disputes</b><br/>
                Farmers and consumers can cancel orders within 6 hours of placing the order unless the product has already shipped.
                Refund requests must be made within 2 days of receipt of the product.
                Disputes will be handled through Hariyali Haat's dispute resolution process, and the decision of Hariyali Haat will be final.<br/><br/>

                <b>8. Prohibited Activities</b><br/>
                Users may not:

                Post false, misleading, or fraudulent information.
                Use the platform to engage in any illegal activities or violate any laws.
                Harm, harass, or exploit other users.
                Use the platform to send spam or unauthorized advertisements.<br/><br/>

                <b>9. Limitation of Liability</b><br/>
                Hariyali Haat is not responsible for any direct, indirect, incidental, or consequential damages arising from the use of the platform, including but not limited to issues related to product quality, delivery, or payment.<br/><br/>

                <b>10. Intellectual Property</b><br/>
                All content on Hariyali Haat, including but not limited to logos, text, images, and software, is the property of Hariyali Haat or its licensors and is protected by copyright and other intellectual property laws.<br/><br/>

                <b>11. Privacy Policy</b><br/>
                Your use of Hariyali Haat is also governed by our Privacy Policy, which outlines how we collect, use, and protect your information.<br/><br/>

                <b>12. Modification of Terms</b><br/>
                We may update these Terms from time to time. Continued use of the platform after changes are made constitutes acceptance of the new Terms.<br/><br/>

                <b>13. Governing Law and Jurisdiction</b><br/>
                These Terms are governed by the laws of Supreme Court. Any disputes arising from these Terms will be resolved in the courts of Supreme Court.<br/><br/>

                <b>14. Contact Information</b><br/>
                For any questions or concerns regarding these Terms, please contact us at +91 834 567 88.<br/><br/>

                By using Hariyali Haat, you agree to comply with these Terms and Conditions. <br/><br/>Thank you for supporting local farmers!
              {/* Add the full terms here or use state to manage content */}
            
            </p>
            <button onClick={CloseModal}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

export default FooterNew;