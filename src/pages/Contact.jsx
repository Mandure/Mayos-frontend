//pages/Contact.jsx
import React, { useState } from "react";
import axios from "axios";
import "../styles/Contact.css";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ theme }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (!form.name || !form.email || !form.message) {
      setError("All fields are required.");
      return;
    }

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/contact", form);
      setSuccess("✅ Message sent! Check your email for confirmation.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`contact-page ${theme === "dark" ? "dark" : ""}`}>
      <h2>Contact Us</h2>

      <p className="contact-sub">
        We usually respond within 24 hours.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>

        {success && <div className="success-msg">{success}</div>}
        {error && <div className="error-msg">{error}</div>}
      </form>

      <div className="contact-info">
        <p>📧 support@mayoskids.com</p>
        <p>📞 +251 994 190 782</p>

        {/* 👇 Contact Developer link */}
        <a
          href="https://www.instagram.com/weirdoo_ff/"
          target="_blank"
          rel="noreferrer"
          className="dev-link"
        >
          Contact Developer
        </a>
      </div>
    </div>
  );
}
