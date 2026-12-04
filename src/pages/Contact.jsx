
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailBody = `Name: ${formData.name}
Email: ${formData.email}

${formData.message}`;

    const mailtoLink =
      `mailto:your-email@example.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;
  };

  return (
    <main className="content-page">
      <section className="page-heading">
        <span className="page-tag">GET IN TOUCH</span>
        <h1>Contact Us</h1>
        <p>Have a question or suggestion? We would love to hear from you.</p>
      </section>

      <section className="contact-card">
        <div className="contact-info">
          <h2>Let's Talk!</h2>
          <p>
            You can contact us for questions, feedback or suggestions
            about WeatherApp.
          </p>

          <div className="contact-item">
            <span>📧</span>
            <div>
              <h3>Email</h3>
              <p>sahd7600@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>🌤️</span>
            <div>
              <h3>Application</h3>
              <p>WeatherApp</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-button">
            Send Message →
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
