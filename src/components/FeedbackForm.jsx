import { useState } from "react";
import "./FeedbackForm.css"; // optional: create this CSS file for styles

const FeedbackForm = () => {
  // Step 1: Initialize state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: ""
  });

  // Step 2: handleChange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Step 4: handleSubmit function
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page reload
    console.log("Form Submitted:", formData); // Log data

    // Optional: clear the form
    setFormData({
      name: "",
      email: "",
      feedback: ""
    });
  };

  return (
    <div className="feedback-container">
      <h2>User Feedback Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label>Feedback:</label>
          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            placeholder="Write your feedback"
            maxLength={200}
          />
          <p>{formData.feedback.length}/200 characters</p>
        </div>

        <button
          type="submit"
          disabled={!formData.name || !formData.email || !formData.feedback}
        >
          Submit
        </button>
      </form>

      <div className="preview">
        <h3>Live Preview:</h3>
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Feedback:</strong> {formData.feedback}</p>
      </div>
    </div>
  );
};

export default FeedbackForm;
