import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStethoscope, 
  faUserMd, 
  faFlask,
  faCalendar,
  faClock,
  faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';

const Appointments = ({ appointments, onAppointmentClick }) => {
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const handleAppointmentClick = (appointment) => {
    setSelectedAppointment(appointment);
    if (onAppointmentClick) {
      onAppointmentClick(appointment);
    }
  };

  const closeModal = () => {
    setSelectedAppointment(null);
  };

  // Sort appointments by date
  const sortedAppointments = [...appointments].sort((a, b) => 
    new Date(a.dateTime) - new Date(b.dateTime)
  );

  return (
    <div className="appointments">
      <h3>Upcoming Appointments</h3>
      <div className="appointment-list">
        {sortedAppointments.length === 0 ? (
          <p>No upcoming appointments</p>
        ) : (
          sortedAppointments.map((appointment) => {
            const date = new Date(appointment.dateTime);
            const formattedDate = date.toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            });
            const time = date.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            });
            
            const iconMap = {
              'checkup': { icon: faStethoscope, color: '#4CAF50' },
              'lab': { icon: faFlask, color: '#9C27B0' },
              'specialist': { icon: faUserMd, color: '#2196F3' }
            };
            
            const { icon, color } = iconMap[appointment.type] || { icon: faUserMd, color: '#2196F3' };

            return (
              <div 
                key={appointment.id} 
                className="appointment-card"
                onClick={() => handleAppointmentClick(appointment)}
              >
                <div className="appointment-icon" style={{ backgroundColor: color }}>
                  <FontAwesomeIcon icon={icon} />
                </div>
                <div className="appointment-details">
                  <h4>{appointment.title || 'Appointment'}</h4>
                  <p>{formattedDate} at {time} • {appointment.location || 'Clinic'}</p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="modal">
          <div className="modal-content">
            <span className="close-btn" onClick={closeModal}>&times;</span>
            <h3>{selectedAppointment.title || 'Appointment Details'}</h3>
            <div className="appointment-details">
              <p>
                <FontAwesomeIcon icon={faCalendar} />
                <span>{new Date(selectedAppointment.dateTime).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </p>
              <p>
                <FontAwesomeIcon icon={faClock} />
                <span>{new Date(selectedAppointment.dateTime).toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  hour12: true 
                })}</span>
              </p>
              <p>
                <FontAwesomeIcon icon={faUserMd} />
                <span>{selectedAppointment.doctor || 'Not specified'}</span>
              </p>
              <p>
                <FontAwesomeIcon icon={faMapMarkerAlt} />
                <span>{selectedAppointment.location || 'Not specified'}</span>
              </p>
              <div className="notes">
                <h4>Notes:</h4>
                <p>{selectedAppointment.notes || 'No additional notes.'}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
