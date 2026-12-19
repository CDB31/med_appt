import './App.css'
import { useState } from 'react';
import Landing_Page from './Components/Landing_Page/Landing_Page';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Sign_Up from './Components/Sign_Up/Sign_Up'
import Login from './Components/Login/Login'
import BookingConsultation from './Components/BookingConsultation';
import Notification from './Components/Notification/Notification';
import ReviewForm from './Components/ReviewForm/ReviewForm';
import ProfileCard from './Components/ProfileCard/ProfileCard';
function App() {
    const [appointment, setAppointment] = useState(null);
    return (
    <div className="App">
      <BrowserRouter>
        <Notification appointment={appointment}>
        <Routes>
          <Route path="/" element={<Landing_Page/>}/>
          <Route path='/Sign_Up' element={<Sign_Up/>}/>
          <Route path='/Login' element={<Login/>}/>
          <Route path='/ReviewForm' element={<ReviewForm />}/>
          <Route path='/BookingConsultation' element={<BookingConsultation onBooked={setAppointment} onCancelled={() => setAppointment(null)}/>} />
         <Route path='/ProfileCard' element={<ProfileCard />}/>
        </Routes>
        </Notification>
      </BrowserRouter>
    </div>
  )
}

export default App