import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h3 className="footer-logo">MODERN <span>WOMEN</span></h3>
          <p>
            Praesent semper feugiat nibh sed pulvinar proin gravida
            hendrerit amet. Commodo nulla facilisi nullam.
          </p>
          <div className="social-icons">
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
            <a href="#">YouTube</a>
            <a href="#">Facebook</a>
          </div>
        </div>

        {/* Links + Categories Row */}
        <div className="footer-links-row">
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>About us</li>
              <li>Products</li>
              <li>Blog</li>
              <li>Contact</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li>Lipstick</li>
              <li>Foundation</li>
              <li>Eyeshadow</li>
              <li>Mascara</li>
              <li>Skincare</li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>123 Beauty Street, Fashion City</p>
          <p>+1 6567 77897</p>
          <p>hello@modernwomen.com</p>
          <p>Mon - Fri: 9AM - 6PM</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Modern Women. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;


