import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faVenus, 
  faCalendarAlt, 
  faPhone, 
  faEnvelope, 
  faMapMarkerAlt,
  faFileMedical,
  faHeartbeat,
  faTint,
  faNotesMedical
} from '@fortawesome/free-solid-svg-icons';

const Reports = ({ patient, vitals }) => {
  if (!patient || !vitals) {
    return <div className="loading">Loading patient data...</div>;
  }

  // Format date of birth
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Format blood pressure
  const formatBloodPressure = (bp) => {
    return bp ? `${bp.systolic || '--'}/${bp.diastolic || '--'} mmHg` : '--/--';
  };

  return (
    <div className="reports-container">
      <h2 className="report-title">
        <FontAwesomeIcon icon={faFileMedical} className="report-icon" />
        Patient Medical Report
      </h2>
      
      <div className="report-section">
        <h3 className="section-title">
          <FontAwesomeIcon icon={faUser} className="section-icon" />
          Personal Information
        </h3>
        <div className="report-grid">
          <div className="report-item">
            <span className="report-label">Full Name:</span>
            <span className="report-value">{`${patient.firstName} ${patient.lastName}`}</span>
          </div>
          <div className="report-item">
            <span className="report-label">Patient ID:</span>
            <span className="report-value">{patient.id}</span>
          </div>
          <div className="report-item">
            <span className="report-label">
              <FontAwesomeIcon icon={faVenus} /> Gender:
            </span>
            <span className="report-value">{patient.gender}</span>
          </div>
          <div className="report-item">
            <span className="report-label">
              <FontAwesomeIcon icon={faCalendarAlt} /> Date of Birth:
            </span>
            <span className="report-value">{formatDate(patient.dateOfBirth)}</span>
          </div>
          <div className="report-item">
            <span className="report-label">
              <FontAwesomeIcon icon={faPhone} /> Phone:
            </span>
            <span className="report-value">{patient.phone || 'Not provided'}</span>
          </div>
          <div className="report-item">
            <span className="report-label">
              <FontAwesomeIcon icon={faEnvelope} /> Email:
            </span>
            <span className="report-value">{patient.email || 'Not provided'}</span>
          </div>
          <div className="report-item full-width">
            <span className="report-label">
              <FontAwesomeIcon icon={faMapMarkerAlt} /> Address:
            </span>
            <span className="report-value">{patient.address || 'Not provided'}</span>
          </div>
        </div>
      </div>

      <div className="report-section">
        <h3 className="section-title">
          <FontAwesomeIcon icon={faHeartbeat} className="section-icon" />
          Vital Signs
        </h3>
        <div className="report-grid">
          <div className="report-item">
            <span className="report-label">Blood Pressure:</span>
            <span className="report-value">{formatBloodPressure(vitals.bloodPressure)}</span>
          </div>
          <div className="report-item">
            <span className="report-label">Heart Rate:</span>
            <span className="report-value">{vitals.heartRate?.value || '--'} bpm</span>
          </div>
          <div className="report-item">
            <span className="report-label">Blood Sugar:</span>
            <span className="report-value">
              {vitals.bloodSugar?.value || '--'} mg/dL
              {vitals.bloodSugar?.fasting ? ' (Fasting)' : ''}
            </span>
          </div>
          <div className="report-item">
            <span className="report-label">Last Updated:</span>
            <span className="report-value">
              {vitals.bloodPressure?.lastUpdated 
                ? new Date(vitals.bloodPressure.lastUpdated).toLocaleString() 
                : '--'}
            </span>
          </div>
        </div>
      </div>

      <div className="report-section">
        <h3 className="section-title">
          <FontAwesomeIcon icon={faNotesMedical} className="section-icon" />
          Medical History Summary
        </h3>
        <div className="medical-history">
          <p>No significant medical history reported.</p>
          {/* You can expand this section with more medical history data as needed */}
        </div>
      </div>

      <div className="report-footer">
        <p>Report generated on: {new Date().toLocaleString()}</p>
        <p className="disclaimer">
          This is an automated report. Please consult with a healthcare professional for detailed analysis.
        </p>
      </div>
    </div>
  );
};

export default Reports;
