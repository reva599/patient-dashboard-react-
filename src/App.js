import React, { useState, useEffect, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { library } from '@fortawesome/fontawesome-svg-core';
import { 
  faHome, faUserMd, faCalendarCheck, faPills, 
  faChartLine, faCog, faHeartbeat, faSearch, 
  faChevronDown, faVenus, faBirthdayCake, 
  faPhone, faEnvelope, faStethoscope, faFlask,
  faCalendar, faClock, faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';

import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Doctors from './pages/Doctors';
import AppointmentsPage from './pages/AppointmentsPage';
import Medications from './pages/Medications';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

// Create context for global state
export const AppContext = createContext();

// Add Font Awesome icons to the library
library.add(
  faHome, faUserMd, faCalendarCheck, faPills, 
  faChartLine, faCog, faHeartbeat, faSearch, 
  faChevronDown, faVenus, faBirthdayCake, 
  faPhone, faEnvelope, faStethoscope, faFlask,
  faCalendar, faClock, faMapMarkerAlt
);

// Mock data
const mockPatientData = {
  id: 'P123456',
  firstName: 'Jessica',
  lastName: 'Taylor',
  gender: 'Female',
  dateOfBirth: '1985-06-15',
  phone: '5551234567',
  email: 'jessica.taylor@example.com',
  address: '123 Health St, Medical City, MC 12345',
  avatar: '', // Initialize with empty string, will be updated when image is uploaded
};

const mockVitals = {
  bloodPressure: {
    systolic: 120,
    diastolic: 80,
    unit: 'mmHg',
    lastUpdated: '2023-11-03T10:30:00Z'
  },
  heartRate: {
    value: 72,
    unit: 'bpm',
    status: 'normal',
    lastUpdated: '2023-11-03T10:30:00Z'
  },
  bloodSugar: {
    value: 95,
    unit: 'mg/dL',
    status: 'normal',
    lastUpdated: '2023-11-03T08:15:00Z',
    fasting: true
  },
  bloodPressureHistory: [
    { date: '2023-10-01', systolic: 118, diastolic: 78 },
    { date: '2023-10-15', systolic: 122, diastolic: 82 },
    { date: '2023-11-01', systolic: 120, diastolic: 80 },
    { date: '2023-11-15', systolic: 121, diastolic: 79 },
    { date: '2023-12-01', systolic: 119, diastolic: 81 }
  ]
};

const mockAppointments = [
  {
    id: 'A1001',
    title: 'Annual Checkup',
    type: 'checkup',
    dateTime: '2023-12-15T09:30:00-05:00',
    doctor: 'Dr. Smith',
    location: 'Main Clinic - Room 302',
    notes: 'Annual physical examination'
  },
  {
    id: 'A1002',
    title: 'Cardiology Follow-up',
    type: 'specialist',
    dateTime: '2024-01-10T14:00:00-05:00',
    doctor: 'Dr. Johnson',
    location: 'Heart Center - Room 105',
    notes: 'Follow-up on blood pressure medication'
  },
  {
    id: 'A1003',
    title: 'Lab Work',
    type: 'lab',
    dateTime: '2024-02-05T08:00:00-05:00',
    doctor: 'Lab Technician',
    location: 'Main Clinic - Lab',
    notes: 'Fasting required - no food 12 hours before'
  }
];

const App = () => {
  const [patient, setPatient] = useState(mockPatientData);
  const [vitals] = useState(mockVitals);
  const [appointments] = useState(mockAppointments);
  const [isLoading, setIsLoading] = useState(true);

  // Handle profile image update
  const handleProfileImageUpdate = (imageUrl) => {
    setPatient(prevState => ({
      ...prevState,
      avatar: imageUrl
    }));
    
    // Here you would typically upload the image to your server
    // and update the patient's profile with the new image URL
    // For now, we're just updating the local state
  };

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <AppContext.Provider value={{ patient, vitals, appointments, handleProfileImageUpdate }}>
      <Router>
        <div className="dashboard">
          <Sidebar />
          <main className="main-content">
            <Header />
            <Routes>
              <Route 
                path="/" 
                element={
                  <Dashboard 
                    patient={patient} 
                    vitals={vitals} 
                    appointments={appointments}
                    onProfileImageUpdate={handleProfileImageUpdate}
                  />
                } 
              />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/appointments" element={<AppointmentsPage />} />
              <Route path="/medications" element={<Medications />} />
              <Route 
                path="/reports" 
                element={
                  <Reports 
                    patient={patient} 
                    vitals={vitals} 
                  />
                } 
              />
              <Route 
                path="/settings" 
                element={
                  <Settings />
                } 
              />
              <Route path="*" element={<Dashboard patient={patient} vitals={vitals} appointments={appointments} />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppContext.Provider>
  );
}

export default App;
