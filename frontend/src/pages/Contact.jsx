import React from "react";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Contact Us</h2>

      <p className="contact-text">
        We'd love to hear from you! Whether it's feedback, a question, or a
        suggestion, feel free to reach out to us.
      </p>

      <form className="contact-form">
        <div className="form-group">
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />
        </div>

        <div className="form-group">
          <label>Your Email</label>
          <input type="email" name="email" placeholder="Enter your email" required />
        </div>

        <div className="form-group full-width">
          <label>Your Message</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>
        </div>

        <button type="submit" className="btn-submit">
          Send Message
        </button>
      </form>

      <div className="contact-section">
        <h3 className="contact-question">Our Contact Information</h3>

        <p className="contact-text">
          📍 Address: 8-1-87, Hyderabad <br />
          📞 Phone: +91 6309577434 <br />
          ✉ Email: support@placementapp.com
        </p>
      </div>
    </div>
  );
}
