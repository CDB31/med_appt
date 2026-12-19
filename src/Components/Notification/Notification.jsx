// Following code has been commented with appropriate comments for your reference.
import Navbar from '../Navbar/Navbar';
import './Notification.css';
// Function component Notification to display user notifications
const Notification = ({ children, appointment }) => {
  // State variables to manage user authentication, username, doctor data, and appointment data
  console.log('Appointment received:', appointment);
  // Return JSX elements to display Navbar, children components, and appointment details if user is logged in
  return (
    <div>
      {/* Render Navbar component */}
      <Navbar ></Navbar>
      {/* Render children components */}
      {children}
      {/* Display appointment details if user is logged in and appointmentData is available */}
      {appointment && (
        <>
        <div className='notification'>
          <div className="appointment-card">
            <div className="appointment-card__content">
              {/* Display title for appointment details */}
              <h3 className="appointment-card__title">Appointment Details</h3>
              <p><strong>Doctor:</strong> {appointment.doctorName}</p>
    <p>Booked by: {appointment.name}</p>
    <p>Date: {appointment.date}</p>
    <p>Time: {appointment.time}</p>
            </div>
          </div>
          </div>
        </>
      )}
    </div>
  );
};

// Export Notification component for use in other parts of the application
export default Notification;
