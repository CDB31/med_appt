import { useState } from 'react';
import './ReviewForm.css';
// Following code has been commented with appropriate comments for your reference.
// Function component for giving reviews
function ReviewForm() {
  // State variables using useState hook
  const [showForm, setShowForm] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    review: '',
    rating: 0
  });

  // Function to handle button click event
  const handleButtonClick = () => {
    setShowForm(true);
  };

  // Function to handle form input changes
  const handleChange = (e) => {
    // Update the form data based on user input
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (!formData.name || !formData.review || !formData.rating) {
      setShowWarning(true);
      return;
    }
  
    setShowWarning(false);
    setSubmittedMessage({ ...formData });
    setHasSubmitted(true);
    setFormData({ name: '', review: '', rating: 0 });
  };

  return (
    <div>
      <h2>Form with Message</h2>
      {!showForm ? (
        // Display button to open the form
        <button onClick={handleButtonClick}>Open Form</button>
      ) : (
        // Display form for giving feedback
        <form onSubmit={handleSubmit}>
          <h2>Give Your Feedback</h2>
          {/* Display warning message if not all fields are filled */}
          {showWarning && <p className="warning">Please fill out all fields.</p>}
          <div>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="review">Review:</label>
            <textarea id="review" name="review" value={formData.review} onChange={handleChange} />
          </div>
          <label htmlFor="rating">Choose a rating</label> 

          <select id="rating" name="rating" value={formData.rating} onChange={handleChange}>
            <option value="1">1</option> 
            <option value="2">2</option> 
            <option value="3">3</option> 
            <option value="4">4</option> 
            <option value="5">5</option> 
          </select>
          {/* Submit button for form submission */}
          <button disabled={hasSubmitted} type="submit">Submit</button>
        </form>
      )}
      {/* Display the submitted message if available */}
      {submittedMessage && (
        <div>
          <h3>Submitted Message:</h3>
          <p>Name: {submittedMessage.name}</p>
        <p>Review: {submittedMessage.review}</p>
        <p>Rating: {submittedMessage.rating}</p>
        </div>
      )}
    </div>
  );
}

export default ReviewForm;
