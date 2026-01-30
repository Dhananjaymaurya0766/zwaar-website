import "./Footer.css";
import { FaXTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="zwaar-footer">
      
      {/* Top Section */}
      <div className="footer-top">
        <div className="footer-top-container">

          {/* Left */}
          <div className="footer-connect">
            <h2>Connect with us</h2>
            <p>
              We're always looking to connect with those who share an interest
              in our products and brands.
            </p>

            <div className="social-icons">
              <FaXTwitter />
              <FaInstagram onClick={() => window.open("https://www.instagram.com/zwaar.detergent/", "_blank")} />
            </div>
          </div>

          {/* Right */}
          <div className="footer-contact">
            <h2>Contact us</h2>
            <p>
              Get in touch with Zwaar and our teams,
            </p>
            <p>
              Phone No.- +91 9450185202
            </p>

            <button className="contact-btn">
              Contact us <span>▶</span>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="footer-links">
          <a href="#">Contact Zwaar</a>
          <a href="#">Popular downloads</a>
          <a href="#">Legal</a>
          <a href="#">Cookie Notice</a>
          <a href="#">Privacy Notice</a>
          <a href="#">Sitemap</a>
          <a href="#">Accessibility</a>
        </div>

        <div className="footer-copy">
          <p>Zwaar Private Limited</p>
          <p>© 2025 Zwaar | <span>Cookie Settings</span></p>
        </div>
      </div>

    </footer>
  );
};


export default Footer;
