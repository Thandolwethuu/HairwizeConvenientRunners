import React, { useState } from 'react';
import './Feedback.css';

export default function Feedback() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Start with some existing reviews
  const [reviews, setReviews] = useState([
    {
      name: "Simi N.",
      date: "2025-08-15",
      message: "Convenient Runners delivered my groceries quickly. Highly recommended!"
    },
    {
      name: "Langelihle MK.",
      date: "2025-10-21",
      message: "Great service, the runner was on time and very polite."
    },
    {
      name: "Ntwenhle M.",
      date: "2025-01-22",
      message: "I had a small issue with my order, but customer support resolved it quickly."
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const newReview = {
      name,
      date: today,
      message
    };

    // Add new review to the top of the list
    setReviews([newReview, ...reviews]);

    // Show success message
    setSubmitted(true);

    // Clear form
    setName('');
    setEmail('');
    setMessage('');

    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="feedback-section">
      <h2>Customer Feedback</h2>

      {/* Existing Reviews */}
      <div className="reviews-section">
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <p className="review-message">"{review.message}"</p>
            <p className="review-info">
              — {review.name}, <span>{review.date}</span>
            </p>
          </div>
        ))}
      </div>

      {submitted && (
        <div className="feedback-success">
          Thank you for your feedback! We appreciate your input.
        </div>
      )}

      {/* Feedback Form */}
      <form className="feedback-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Your Feedback"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows="5"
        ></textarea>

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
}
