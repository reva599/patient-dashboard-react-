import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faUserMd, 
  faCalendarCheck, 
  faPills, 
  faChartLine, 
  faCog,
  faHeartbeat
} from '@fortawesome/free-solid-svg-icons';

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { to: '/', icon: faHome, label: 'Dashboard' },
    { to: '/doctors', icon: faUserMd, label: 'Doctors' },
    { to: '/appointments', icon: faCalendarCheck, label: 'Appointments' },
    { to: '/medications', icon: faPills, label: 'Medications' },
    { to: '/reports', icon: faChartLine, label: 'Reports' },
    { to: '/settings', icon: faCog, label: 'Settings' },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <FontAwesomeIcon icon={faHeartbeat} className="logo-icon" />
        <h1>HealthTrack</h1>
      </div>
      <nav className="main-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.to} className={location.pathname === item.to ? 'active' : ''}>
              <Link to={item.to}>
                <FontAwesomeIcon icon={item.icon} />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
