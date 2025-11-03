// In your Settings.js file
import React, { useState, useEffect, useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AppContext } from '../App';
import { 
  faUser, 
  faBell, 
  faLock, 
  faPalette,
  faSave,
  faTimes,
  faCheck,
  faMoon,
  faSun,
  faLanguage,
  faEnvelope,
  faChevronRight,
  faImage,
  faUserCircle,
  faShieldAlt,
  faSignOutAlt,
  faTrashAlt,
  faCog,
  faUserShield,
  faLockOpen,
  faGlobe,
  faDesktop,
  faMobileAlt,
  faTabletAlt
} from '@fortawesome/free-solid-svg-icons';
import './Settings.css';

const Settings = () => {
  const { patient, handleProfileImageUpdate } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [profileImage, setProfileImage] = useState(patient?.avatar || '');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false
  });
  const [formData, setFormData] = useState({
    firstName: patient?.firstName || 'Jessica',
    lastName: patient?.lastName || 'Taylor',
    email: patient?.email || 'jessica.taylor@example.com',
    phone: patient?.phone || '(555) 123-4567',
    address: patient?.address || '123 Health St, Medical City',
    language: 'en',
    timezone: 'America/New_York'
  });

  // Apply theme when dark mode changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result;
        setProfileImage(imageUrl);
        if (handleProfileImageUpdate) {
          handleProfileImageUpdate(imageUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setNotifications(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Settings saved:', { ...formData, notifications, isDarkMode });
    // Add your save logic here
  };

  const settingsTabs = [
    { id: 'profile', icon: faUser, label: 'Profile' },
    { id: 'appearance', icon: faPalette, label: 'Appearance' },
    { id: 'notifications', icon: faBell, label: 'Notifications' },
    { id: 'security', icon: faShieldAlt, label: 'Security' },
    { id: 'account', icon: faUserCircle, label: 'Account' }
  ];

  const themeOptions = [
    { id: 'light', icon: faSun, label: 'Light' },
    { id: 'dark', icon: faMoon, label: 'Dark' },
    { id: 'system', icon: faDesktop, label: 'System' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' }
  ];

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account preferences and settings</p>
      </div>
      
      <div className="settings-layout">
        <div className="settings-sidebar">
          {settingsTabs.map(tab => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <FontAwesomeIcon icon={tab.icon} className="tab-icon" />
              <span className="tab-label">{tab.label}</span>
              <FontAwesomeIcon icon={faChevronRight} className="tab-chevron" />
            </button>
          ))}
        </div>
        
        <div className="settings-content">
          <form onSubmit={handleSubmit}>
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="settings-section">
                <h2 className="section-title">
                  <FontAwesomeIcon icon={faUser} className="section-icon" />
                  Profile Information
                </h2>
                
                <div className="profile-picture-upload">
                  <div className="avatar-container">
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" className="profile-avatar" />
                    ) : (
                      <div className="default-avatar">
                        <FontAwesomeIcon icon={faUser} className="avatar-icon" />
                      </div>
                    )}
                    <label className="upload-overlay" title="Change profile picture">
                      <FontAwesomeIcon icon={faImage} className="upload-icon" />
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="file-input" 
                        onChange={handleImageUpload}
                      />
                    </label>
                  </div>
                  <p className="upload-hint">
                    We recommend using a square image at least 400x400px in size.
                  </p>
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input 
                      id="firstName"
                      type="text" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input 
                      id="lastName"
                      type="text" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group full-width">
                    <label htmlFor="email">Email</label>
                    <div className="input-with-icon">
                      <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                      <input 
                        id="email"
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input 
                      id="phone"
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group full-width">
                    <label htmlFor="address">Address</label>
                    <textarea 
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="form-textarea"
                      rows="3"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="settings-section">
                <h2 className="section-title">
                  <FontAwesomeIcon icon={faPalette} className="section-icon" />
                  Appearance
                </h2>
                
                <div className="form-group">
                  <label>Theme</label>
                  <div className="theme-options">
                    {themeOptions.map(theme => (
                      <div 
                        key={theme.id}
                        className={`theme-option ${isDarkMode === (theme.id === 'dark') ? 'active' : ''}`}
                        onClick={() => setIsDarkMode(theme.id === 'dark')}
                      >
                        <FontAwesomeIcon icon={theme.icon} className="theme-icon" />
                        <span>{theme.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Accent Color</label>
                  <div className="color-picker">
                    {['#4f46e5', '#7c3aed', '#9333ea', '#c026d3', '#db2777', '#e11d48'].map(color => (
                      <div
                        key={color}
                        className="color-option"
                        style={{ backgroundColor: color }}
                        onClick={() => {
                          document.documentElement.style.setProperty('--primary-color', color);
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Font Size</label>
                  <div className="text-size-options">
                    <button type="button" className="size-option">A</button>
                    <button type="button" className="size-option active">A</button>
                    <button type="button" className="size-option">A</button>
                  </div>
                </div>

                <div className="form-group">
                  <label>Language</label>
                  <div className="language-selector">
                    <FontAwesomeIcon icon={faGlobe} className="language-icon" />
                    <select
                      name="language"
                      value={formData.language}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      {languageOptions.map(lang => (
                        <option key={lang.value} value={lang.value}>
                          {lang.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h2 className="section-title">
                  <FontAwesomeIcon icon={faBell} className="section-icon" />
                  Notifications
                </h2>
                
                <div className="notification-options">
                  <div className="notification-category">
                    <h3>Email Notifications</h3>
                    <div className="notification-item">
                      <div className="notification-details">
                        <h4>Appointment Reminders</h4>
                        <p>Get reminders about upcoming appointments</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="email"
                          checked={notifications.email}
                          onChange={handleInputChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="notification-category">
                    <h3>Push Notifications</h3>
                    <div className="notification-item">
                      <div className="notification-details">
                        <h4>App Updates</h4>
                        <p>Get notified about new features and updates</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="push"
                          checked={notifications.push}
                          onChange={handleInputChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="settings-section">
                <h2 className="section-title">
                  <FontAwesomeIcon icon={faShieldAlt} className="section-icon" />
                  Security
                </h2>
                
                <div className="security-options">
                  <div className="security-option">
                    <div className="option-icon">
                      <FontAwesomeIcon icon={faLock} />
                    </div>
                    <div className="option-details">
                      <h3>Change Password</h3>
                      <p>Update your account password</p>
                    </div>
                    <button type="button" className="btn btn-outline">Change</button>
                  </div>
                  
                  <div className="security-option">
                    <div className="option-icon">
                      <FontAwesomeIcon icon={faUserShield} />
                    </div>
                    <div className="option-details">
                      <h3>Two-Factor Authentication</h3>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={true}
                        onChange={() => {}}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>

                  <div className="security-option">
                    <div className="option-icon">
                      <FontAwesomeIcon icon={faLockOpen} />
                    </div>
                    <div className="option-details">
                      <h3>Active Sessions</h3>
                      <p>View and manage your active login sessions</p>
                    </div>
                    <button type="button" className="btn btn-text">View All</button>
                  </div>
                </div>
              </div>
            )}

            {/* Account Tab */}
            {activeTab === 'account' && (
              <div className="settings-section">
                <h2 className="section-title">
                  <FontAwesomeIcon icon={faUserCircle} className="section-icon" />
                  Account Settings
                </h2>
                
                <div className="account-options">
                  <div className="account-option">
                    <div className="option-icon">
                      <FontAwesomeIcon icon={faGlobe} />
                    </div>
                    <div className="option-details">
                      <h3>Language</h3>
                      <p>Change the language of the application</p>
                    </div>
                    <select
                      name="language"
                      value={formData.language}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      {languageOptions.map(lang => (
                        <option key={lang.value} value={lang.value}>
                          {lang.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="account-option">
                    <div className="option-icon">
                      <FontAwesomeIcon icon={faDesktop} />
                    </div>
                    <div className="option-details">
                      <h3>Device Settings</h3>
                      <p>Configure settings for this device</p>
                    </div>
                    <button type="button" className="btn btn-outline">Configure</button>
                  </div>
                  
                  <div className="account-option danger-zone">
                    <div className="option-icon">
                      <FontAwesomeIcon icon={faTrashAlt} />
                    </div>
                    <div className="option-details">
                      <h3>Delete Account</h3>
                      <p>Permanently delete your account and all data</p>
                    </div>
                    <button type="button" className="btn btn-danger">
                      <FontAwesomeIcon icon={faTrashAlt} /> Delete
                    </button>
                  </div>
                  
                  <div className="account-option">
                    <div className="option-icon">
                      <FontAwesomeIcon icon={faSignOutAlt} />
                    </div>
                    <div className="option-details">
                      <h3>Sign Out</h3>
                      <p>Sign out of your account on this device</p>
                    </div>
                    <button type="button" className="btn btn-outline">
                      <FontAwesomeIcon icon={faSignOutAlt} /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            <div className="form-actions">
              <button type="button" className="btn btn-secondary">
                <FontAwesomeIcon icon={faTimes} /> Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <FontAwesomeIcon icon={faSave} /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;