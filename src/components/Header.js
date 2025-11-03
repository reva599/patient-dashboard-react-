import React, { useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBell, faUser, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { AppContext } from '../App';

const Header = () => {
  const { patient } = useContext(AppContext);
  
  return (
    <header className="header">
      <div className="search-bar">
        <FontAwesomeIcon icon={faSearch} className="search-icon" />
        <input type="text" placeholder="Search patients, appointments..." className="search-input" />
      </div>
      
      <div className="header-actions">
        <button className="notification-btn">
          <FontAwesomeIcon icon={faBell} className="notification-icon" />
          <span className="notification-badge">3</span>
        </button>
        
        <div className="user-profile">
          <div className="user-avatar">
            {patient?.avatar ? (
              <img 
                src={patient.avatar} 
                alt={`${patient.firstName} ${patient.lastName}`}
                className="profile-image"
              />
            ) : (
              <div className="default-avatar">
                <FontAwesomeIcon icon={faUser} className="user-icon" />
              </div>
            )}
          </div>
          <div className="user-info">
            <span className="user-name">{patient?.firstName} {patient?.lastName}</span>
            <span className="user-role">Patient</span>
          </div>
          <button className="dropdown-btn">
            <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
