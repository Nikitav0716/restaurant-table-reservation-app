import React from "react";
import { Facebook, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <>
      <style>{`
        .footer {
          background-color: #0f0f0f;
          color: white;
          padding: 60px 80px;
          font-family: Arial, sans-serif;
        }

        .newsletter {
          text-align: center;
          margin-bottom: 60px;
        }

        .newsletter h2 {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .newsletter p {
          color: #aaa;
          margin-bottom: 25px;
        }

        .newsletter-box {
          display: flex;
          justify-content: center;
          max-width: 500px;
          margin: auto;
          border: 2px solid orange;
        }

        .newsletter-box input {
          flex: 1;
          padding: 12px;
          border: none;
          background-color: transparent;
          color: white;
          outline: none;
        }

        .newsletter-box button {
          background-color: orange;
          border: none;
          padding: 12px 25px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .newsletter-box button:hover {
          background-color: #ff9900;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }

        .footer-left h3 {
          margin-bottom: 15px;
        }

        .social-icons {
          display: flex;
          gap: 15px;
          cursor: pointer;
        }

        .social-icons svg {
          color: orange;
          transition: 0.3s;
        }

        .social-icons svg:hover {
          color: white;
        }

        .footer-right {
          display: flex;
          gap: 25px;
        }

        .footer-right a {
          text-decoration: none;
          color: white;
          transition: 0.3s;
        }

        .footer-right a:hover {
          color: orange;
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            gap: 30px;
            text-align: center;
          }

          .newsletter-box {
            flex-direction: column;
          }

          .newsletter-box button {
            width: 100%;
          }
        }
      `}</style>

      <footer className="footer">
        {/* Newsletter Section */}
        <div className="newsletter">
          <h2>Get Latest Update on All Offers</h2>
          <p>Subscribe to our newsletter to get frequent updates</p>

          <div className="newsletter-box">
            <input type="email" placeholder="Email address" />
            <button>Join Now</button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-left">
            <h3>BALAJI RESTAURANT</h3>
            <div className="social-icons">
              <Facebook size={22} />
              <Instagram size={22} />
              <Youtube size={22} />
            </div>
          </div>

          <div className="footer-right">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Menu</a>
            <a href="#">Privacy policy</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;