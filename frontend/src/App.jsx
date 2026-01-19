import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import ApplyService from './pages/ApplyService';
import Dashboard from './pages/Dashboard';
import AdminServices from './pages/admin/AdminServices';
import AdminApplications from './pages/admin/AdminApplications';
import AdminReports from './pages/admin/AdminReports';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="apply" element={<ApplyService />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="admin/services" element={<AdminServices />} />
        <Route path="admin/applications" element={<AdminApplications />} />
        <Route path="admin/reports" element={<AdminReports />} />
      </Route>
    </Routes>
  );
}

export default App;