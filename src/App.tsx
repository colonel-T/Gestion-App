import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Homepage from './pages/Homepage';
import FormationPage from './pages/FormationPage'; // ✅ import your formation page
import ServicesPage from './pages/ServicesPage'; // ✅ import your services page
import ContactPage from './pages/ContactPage';  // ✅ import your contact page
import InscriptionPage from './pages/InscriptionPage';  // ✅ import your inscription page

import AdminDashboard from './pages/AdminDashboard';  // ✅ import your admindashboard page
import VisaServices from './pages/VisaServices';      // ✅ import your visa-services page
import Login from './pages/Login';      // ✅ import your Login page

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Homepage / root */}
        <Route path="/" element={<Homepage />} />

        {/* Formation page */}
        <Route path="/formations" element={<FormationPage />} />

        {/* Services Page */}
        <Route path="/services" element={<ServicesPage />} />  

        {/* Contact Page */}
        <Route path="/contact" element={<ContactPage />} />

        {/* Inscription Page */}
        <Route path="/inscription" element={<InscriptionPage />} />

        {/* AdminDashboard Page */}
        <Route path="/admindashboard" element={<AdminDashboard />} />

        {/* VisaServices Page */}
        <Route path="/visa-services" element={<VisaServices />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Other pages */}
        <Route path="/students" element={<Students />} />
        <Route path="/teachers" element={<Teachers />} />


        {/* Optional: catch-all redirect to homepage */}
        {/* <Route path="*" element={<Homepage />} /> */}
      </Routes>
    </Router>
  );
};

export default App;