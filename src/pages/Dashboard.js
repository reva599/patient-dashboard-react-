import React from 'react';
import PatientInfo from '../components/PatientInfo';
import HealthStats from '../components/HealthStats';
import BloodPressureChart from '../components/BloodPressureChart';
import Appointments from '../components/Appointments';

const Dashboard = ({ patient, vitals, appointments }) => {
  return (
    <div className="content-wrapper">
      <PatientInfo patient={patient} />
      <HealthStats vitals={vitals} />
      <BloodPressureChart bloodPressureData={vitals.bloodPressureHistory} />
      <Appointments appointments={appointments} />
    </div>
  );
};

export default Dashboard;
