import React, { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVenus, 
  faBirthdayCake, 
  faPhone, 
  faEnvelope, 
  faMapMarkerAlt,
  faCamera,
  faTimes
} from '@fortawesome/free-solid-svg-icons';

const PatientInfo = ({ patient, onProfileImageUpdate }) => {
  const [previewImage, setPreviewImage] = useState(patient.avatar || '');
  const [isHovering, setIsHovering] = useState(false);
  const fileInputRef = useRef(null);

  // Format date of birth
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Format phone number
  const formatPhoneNumber = (phoneNumber) => {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    return match ? `(${match[1]}) ${match[2]}-${match[3]}` : phoneNumber;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result;
        setPreviewImage(imageUrl);
        // Call the parent component's handler if provided
        if (onProfileImageUpdate) {
          onProfileImageUpdate(imageUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    setPreviewImage('');
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    // Notify parent of removal
    if (onProfileImageUpdate) {
      onProfileImageUpdate('');
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="patient-info">
      <div className="patient-header">
        <div 
          className={`patient-avatar ${isHovering ? 'hover' : ''}`}
          onClick={handleClick}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {previewImage ? (
            <div className="avatar-image-container">
              <img 
                src={previewImage || 'https://via.placeholder.com/150'} 
                alt={`${patient.firstName} ${patient.lastName}`}
              />
              <div className="avatar-overlay">
                <FontAwesomeIcon icon={faCamera} className="camera-icon" />
                <span>Change Photo</span>
              </div>
              {previewImage && (
                <button 
                  className="remove-image-btn" 
                  onClick={handleRemoveImage}
                  aria-label="Remove profile picture"
                >
                  <FontAwesomeIcon icon={faTimes} />
                </button>
              )}
            </div>
          ) : (
            <div className="avatar-upload">
              <FontAwesomeIcon icon={faCamera} className="camera-icon" />
              <span>Add Photo</span>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            style={{ display: 'none' }}
          />
        </div>
        <div className="patient-details">
          <h2>{patient.firstName} {patient.lastName}</h2>
          <p className="patient-id">ID: <span>{patient.id}</span></p>
          <div className="patient-meta">
            <span><FontAwesomeIcon icon={faVenus} /> {patient.gender}</span>
            <span><FontAwesomeIcon icon={faBirthdayCake} /> {formatDate(patient.dateOfBirth)}</span>
            <span><FontAwesomeIcon icon={faPhone} /> {formatPhoneNumber(patient.phone)}</span>
            <span><FontAwesomeIcon icon={faEnvelope} /> {patient.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientInfo;
