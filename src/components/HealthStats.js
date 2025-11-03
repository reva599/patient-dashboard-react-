import React from 'react';

const HealthStats = ({ vitals }) => {
  return (
    <div className="health-stats">
      <div className="stat-card">
        <h3>Blood Pressure</h3>
        <p className="stat-value">
          {vitals.bloodPressure ? `${vitals.bloodPressure.systolic || '--'}/${vitals.bloodPressure.diastolic || '--'}` : '--/--'}
        </p>
        <p className="stat-label">mmHg</p>
      </div>
      <div className="stat-card">
        <h3>Heart Rate</h3>
        <p className="stat-value" id="heart-rate">
          {vitals.heartRate?.value || '--'}
        </p>
        <p className="stat-label">bpm</p>
      </div>
      <div className="stat-card">
        <h3>Blood Sugar</h3>
        <p className="stat-value" id="blood-sugar">
          {vitals.bloodSugar?.value || '--'}
        </p>
        <p className="stat-label">mg/dL</p>
      </div>
    </div>
  );
};

export default HealthStats;
