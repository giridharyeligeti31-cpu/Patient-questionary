import './App.css';
import csLogo from './assets/cs-logo.jpg';

import { BrowserRouter, Routes, Route, NavLink, Outlet, useNavigate, useOutletContext, useParams, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import {
  FaCalendarAlt,
  FaCalendarPlus,
  FaCommentDots,
  FaAddressBook,
  FaClipboardList,
  FaUsers,
  FaPaperPlane,
  FaUserMd,
  FaFileAlt,
  FaPen,
  FaStethoscope,
  FaSignOutAlt,
  FaUser,
  FaCalendarCheck,
  FaDesktop,
  FaCapsules,
  FaClock,
  FaTimes,
  FaSearch
} from 'react-icons/fa';
import PhysicianAdvisory from './PhysicianAdvisory';
import Login from './Login';

function Sidebar({ onLogout }) {
  const [isHealthCalendarOpen, setIsHealthCalendarOpen] = useState(true);
  const [isQuestionnaireOpen, setIsQuestionnaireOpen] = useState(true);

  return (
    <div className="sidebar neu-sidebar">
      <div className="sidebar-header">
        <img src={csLogo} alt="Clinic Logo" className="sidebar-logo" />
        <h2>Clinic</h2>
      </div>
      <nav className="nav-menu">
        {/* Health Calendar Dropdown */}
        <div className="nav-group">
          <div className="nav-group-header" onClick={() => setIsHealthCalendarOpen(!isHealthCalendarOpen)}>
            <div className="nav-group-title">
              <FaCalendarAlt className="nav-icon" />
              <span>Health Calendar</span>
            </div>
            <span>{isHealthCalendarOpen ? '▼' : '▶'}</span>
          </div>
          {isHealthCalendarOpen && (
            <div className="nav-subgroup">
              <NavLink to="/patients" className={({ isActive }) => "nav-subitem" + (isActive ? " active" : "")}>
                <FaUser className="nav-icon" />
                <span>Patients</span>
              </NavLink>
              <NavLink to="/appointments" className={({ isActive }) => "nav-subitem" + (isActive ? " active" : "")}>
                <FaCalendarCheck className="nav-icon" />
                <span>Appointments</span>
              </NavLink>
              <NavLink to="/front-desk" className={({ isActive }) => "nav-subitem" + (isActive ? " active" : "")}>
                <FaDesktop className="nav-icon" />
                <span>Front Desk</span>
              </NavLink>
              <NavLink to="/refill-requests" className={({ isActive }) => "nav-subitem" + (isActive ? " active" : "")}>
                <FaCapsules className="nav-icon" />
                <span>Refill Requests</span>
              </NavLink>
              <NavLink to="/clinic-logs" className={({ isActive }) => "nav-subitem" + (isActive ? " active" : "")}>
                <FaClock className="nav-icon" />
                <span>Clinic Availability Logs</span>
              </NavLink>
            </div>
          )}
        </div>

        <NavLink to="/athena-calendar" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
          <FaCalendarPlus className="nav-icon" />
          <span>Athena Calendar</span>
        </NavLink>
        <NavLink to="/insurance-chat" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
          <FaCommentDots className="nav-icon" />
          <span>Insurance Chat</span>
        </NavLink>
        <NavLink to="/phone-directory" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
          <FaAddressBook className="nav-icon" />
          <span>Phone Directory</span>
        </NavLink>

        <div className="nav-group">
          <div className="nav-group-header" onClick={() => setIsQuestionnaireOpen(!isQuestionnaireOpen)}>
            <div className="nav-group-title">
              <FaClipboardList className="nav-icon" />
              <span>Patient Questionnaire</span>
            </div>
            <span>{isQuestionnaireOpen ? '▼' : '▶'}</span>
          </div>
          {isQuestionnaireOpen && (
            <div className="nav-subgroup">
              <NavLink to="/patients" className={({ isActive }) => "nav-subitem" + (isActive ? " active" : "")}>
                <FaUsers className="nav-icon" />
                <span>Patients</span>
              </NavLink>
              <NavLink to="/bulk-forms" className={({ isActive }) => "nav-subitem" + (isActive ? " active" : "")}>
                <FaPaperPlane className="nav-icon" />
                <span>Send Bulk Forms</span>
              </NavLink>
            </div>
          )}
        </div>

        <NavLink to="/physician-advisory" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
          <FaStethoscope className="nav-icon" />
          <span>Physician Advisory</span>
        </NavLink>

        <NavLink to="/staff-management" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
          <FaUserMd className="nav-icon" />
          <span>Staff Management</span>
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <button className="neu-button logout-btn" onClick={onLogout}>
          <FaSignOutAlt className="nav-icon" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

function DashboardLayout({ onLogout }) {
  const [patients, setPatients] = useState([]);

  return (
    <div className="container">
      <Sidebar onLogout={onLogout} />
      <div className="content">
        <Outlet context={{ patients, setPatients }} />
      </div>
    </div>
  );
}

function AppointmentsPage() {
  const [appointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 2, 3)); // March 3, 2026

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const [currentMonth, setCurrentMonth] = useState(monthNames[selectedDate.getMonth()]);
  const [currentYear, setCurrentYear] = useState(selectedDate.getFullYear());

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const viewedDate = new Date(selectedDate);
  viewedDate.setHours(0, 0, 0, 0);

  const isPast = viewedDate < today;
  const isToday = viewedDate.getTime() === today.getTime();

  const currentDay = selectedDate.getDate();

  // Helper to get days in month for the calendar
  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

  // We'll show the calendar for the selectedDate's month
  const daysInMonth = getDaysInMonth(selectedDate.getMonth(), selectedDate.getFullYear());
  const firstDay = getFirstDayOfMonth(selectedDate.getMonth(), selectedDate.getFullYear());

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const handleDateClick = (day) => {
    if (!day) return;
    const newDate = new Date(selectedDate);
    newDate.setDate(day);
    setSelectedDate(newDate);
    // Ensure currentMonth (string) stays in sync in case year/month changed
    setCurrentMonth(monthNames[newDate.getMonth()]);
    setCurrentYear(newDate.getFullYear());
  };

  return (
    <div className="page-container appointments-page-layout">
      <div className="appointments-main-content">
        <div className="page-header">
          <h1>Today's Appointments ({appointments.length})</h1>
        </div>

        {appointments.length === 0 && (
          <div className="large-placeholder-box neu-card">
            <FaCalendarCheck className="placeholder-icon" />
            <p>No appointments scheduled for {isToday ? 'today' : `${currentMonth} ${currentDay}`}</p>
          </div>
        )}

        <div className="scheduled-section">
          <div className="section-header">
            <div className="section-title-group">
              <h2>{isPast ? 'Past Appointments' : 'Scheduled Appointments'}</h2>
              <span className="current-date-label">{currentMonth} {currentDay}, {currentYear}</span>
            </div>
            {!isPast && (
              <button className="neu-button reminder-btn">
                Send Reminder (0)
              </button>
            )}
          </div>

          <div className="table-container neu-card">
            {appointments.length > 0 ? (
              <table className="patients-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Patient</th>
                    <th>Reason for Visit</th>
                    <th>Doctor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appt) => (
                    <tr key={appt.id}>
                      <td style={{ fontWeight: '700', color: 'var(--primary-accent)' }}>{appt.time}</td>
                      <td>{appt.patient}</td>
                      <td>{appt.reason}</td>
                      <td>{appt.doctor}</td>
                      <td>
                        <span className={`status-badge status-${appt.status.toLowerCase()}`}>
                          {appt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-table-state">
                <p>No appointments found for this date</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="appointments-sidebar">
        <div className="calendar-container neu-card">
          <div className="calendar-header">
            <h3>{currentMonth} {currentYear}</h3>
          </div>
          <div className="calendar-grid">
            <div className="calendar-day-label">Su</div>
            <div className="calendar-day-label">Mo</div>
            <div className="calendar-day-label">Tu</div>
            <div className="calendar-day-label">We</div>
            <div className="calendar-day-label">Th</div>
            <div className="calendar-day-label">Fr</div>
            <div className="calendar-day-label">Sa</div>

            {calendarDays.map((day, index) => (
              <div
                key={index}
                className={`calendar-day ${day === currentDay ? 'current-day-highlight' : ''} ${!day ? 'empty-day' : ''}`}
                onClick={() => handleDateClick(day)}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PatientsPage() {
  const { patients, setPatients } = useOutletContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    age: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', contact: '', age: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.contact && formData.age) {
      setPatients([...patients, {
        id: (patients.length + 1).toString(), // Using length + 1 as a simple ID for search testing
        name: formData.name,
        email: formData.contact,
        dob: 'N/A',
        age: formData.age,
        phone: formData.contact,
        formAssigned: 'General Checkup Form',
        status: 'In Progress',
        forms: []
      }]);
      handleCloseModal();
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.id.includes(searchQuery)
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="header-title-group">
          <h1>Patients</h1>
          <span className="patient-count-badge">Total Patients: {patients.length}</span>
        </div>
        <button
          className="neu-button"
          style={{ backgroundColor: 'var(--primary-accent)', color: 'white' }}
          onClick={handleOpenModal}
        >
          + Add Patient
        </button>
      </div>

      <div className="search-bar-container">
        <div className="neu-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            className="neu-input search-bar"
            placeholder="Search by Name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="table-container">
        {patients.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><FaUsers /></div>
            <p>No patients in the system. Add your first patient to get started.</p>
          </div>
        ) : filteredPatients.length > 0 ? (
          <table className="patients-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Age</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td style={{ fontWeight: '700', color: 'var(--text-secondary)' }}>#{patient.id}</td>
                  <td>
                    <span className="patient-name">{patient.name}</span>
                  </td>
                  <td>{patient.phone || patient.email}</td>
                  <td>{patient.age || 'N/A'}</td>
                  <td>
                    <span className={`status-badge status-${patient.status.toLowerCase().replace(' ', '-')}`}>
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <p>No results found for "{searchQuery}"</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="advisory-modal-backdrop">
          <div className="advisory-modal-card neu-card">
            <button className="modal-close-btn" onClick={handleCloseModal}><FaTimes /></button>
            <h2 className="modal-title">Add Patient</h2>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="neu-input"
                  placeholder="Full Name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact (Phone/Email)</label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  className="neu-input"
                  placeholder="Contact details"
                  required
                />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="neu-input"
                  placeholder="Age"
                  required
                />
              </div>
              <button type="submit" className="neu-button" style={{ backgroundColor: 'var(--primary-accent)', color: 'white', marginTop: '10px' }}>
                Add Patient
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function PatientDetailsPage() {
  const { patients, setPatients } = useOutletContext();
  const navigate = useNavigate();
  const { id } = useParams();

  const patient = patients.find(p => p.id === id);
  const [isAddFormModalOpen, setIsAddFormModalOpen] = useState(false);
  const [newFormName, setNewFormName] = useState('General Checkup Form');

  if (!patient) {
    return (
      <div className="page-container">
        <div className="page-header">
          <button className="btn btn-secondary" onClick={() => navigate('/patients')}>&larr; Back to Patients</button>
        </div>
        <div className="empty-state">
          <p>Patient not found.</p>
        </div>
      </div>
    );
  }

  const getInitials = (name) => {
    const names = name.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const handleOpenAddFormModal = () => setIsAddFormModalOpen(true);

  const handleCloseAddFormModal = () => {
    setIsAddFormModalOpen(false);
    setNewFormName('General Checkup Form');
  };

  const handleAddFormSubmit = (e) => {
    e.preventDefault();
    const updatedPatients = patients.map(p => {
      if (p.id === id) {
        return {
          ...p,
          forms: [...(p.forms || []), {
            id: Date.now().toString(),
            name: newFormName,
            status: 'In Progress'
          }]
        };
      }
      return p;
    });
    setPatients(updatedPatients);
    handleCloseAddFormModal();
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <button className="btn btn-secondary" onClick={() => navigate('/patients')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          &larr; Back to Patients
        </button>
      </div>

      <div className="patient-profile-card neu-card">
        <div className="profile-left">
          <div className="avatar-circle">
            <span>{getInitials(patient.name)}</span>
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{patient.name}</h2>
            <p className="profile-dob">DOB: {patient.dob}</p>
          </div>
        </div>
        <div className="profile-right">
          <div className="contact-info">
            <span className="contact-label">Email:</span>
            <span className="contact-value">{patient.email}</span>
          </div>
          <div className="contact-info">
            <span className="contact-label">Phone:</span>
            <span className="contact-value">{patient.phone}</span>
          </div>
        </div>
      </div>

      <div className="forms-section-header">
        <h2>Forms</h2>
        <button className="btn btn-primary" onClick={handleOpenAddFormModal}>+ Add Form</button>
      </div>

      <div className="table-container">
        {(!patient.forms || patient.forms.length === 0) ? (
          <div className="empty-state">
            <p>No forms assigned to this patient.</p>
          </div>
        ) : (
          <table className="patients-table">
            <thead>
              <tr>
                <th>Form Name</th>
                <th>Status</th>
                <th>Send Form</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {patient.forms.map((form) => (
                <tr key={form.id}>
                  <td>{form.name}</td>
                  <td>
                    <span className={`status-badge detail-status-${form.status.toLowerCase().replace(' ', '-')}`}>
                      {form.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-soft"
                      disabled={form.status === 'Submitted'}
                    >
                      {form.status === 'Submitted' ? 'Sent' : 'Send Form'}
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon btn-edit" title="View">View</button>
                      <button className="btn-icon btn-edit" title="Download">↓</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isAddFormModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h2>Assign New Form</h2>
              <p>Select a form to assign to {patient.name}.</p>
            </div>

            <form onSubmit={handleAddFormSubmit} className="modal-form">
              <div className="form-group">
                <label>Form Type <span className="required">*</span></label>
                <select
                  className="country-select form-select"
                  style={{ width: '100%' }}
                  value={newFormName}
                  onChange={(e) => setNewFormName(e.target.value)}
                  required
                >
                  <option value="General Checkup Form">General Checkup Form</option>
                  <option value="Insurance Form">Insurance Form</option>
                  <option value="Consent Form">Consent Form</option>
                  <option value="Medical History Update">Medical History Update</option>
                </select>
              </div>
              <div className="modal-actions" style={{ marginTop: '30px' }}>
                <button type="button" className="btn btn-cancel" onClick={handleCloseAddFormModal}>Cancel</button>
                <button type="submit" className="btn btn-success">Assign Form</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
function SignaturePad({ onSave }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#2b3674';
  }, []);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const save = () => {
    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL('image/png');
    onSave(dataURL);
  };

  return (
    <div className="q-signature-container">
      <canvas
        ref={canvasRef}
        width={600}
        height={200}
        className="q-signature-canvas-pad"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseOut={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        style={{ touchAction: 'none' }}
      />
      <div className="q-signature-controls">
        <button type="button" className="neu-button" onClick={clear}>Clear</button>
        <button type="button" className="neu-button" onClick={save} style={{ background: 'var(--primary-accent)', color: '#fff' }}>Save Signature</button>
      </div>
    </div>
  );
}

function PatientESignature() {
  const navigate = useNavigate();

  const handleSave = (dataURL) => {
    alert('Signature saved successfully! Returning to dashboard.');
    navigate('/patients');
  };

  return (
    <div className="page-container questionnaire-page">
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <button className="btn btn-secondary" onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          &larr; Back to Form
        </button>
      </div>

      <div className="questionnaire-card" style={{ textAlign: 'center' }}>
        <div className="q-header" style={{ borderBottom: '2px solid var(--nm-dark)' }}>
          <h1 style={{ fontSize: '28px', color: 'var(--text-main)', marginBottom: '10px' }}>Patient Signature</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Please draw your signature in the box below and click save.</p>
        </div>

        <div style={{ padding: '40px 0' }}>
          <SignaturePad onSave={handleSave} />
        </div>
      </div>
    </div>
  );
}

function PatientQuestionnaire() {

  const navigate = useNavigate();



  return (
    <div className="page-container questionnaire-page">
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <button className="btn btn-secondary" onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          &larr; Back
        </button>
      </div>

      <div className="questionnaire-card">
        <div className="q-header">
          <div className="q-hospital-header">
            <div className="q-logo-name-container">
              <img src={csLogo} alt="Cedars-Sinai Logo" className="q-hospital-logo" />
              <div className="q-hospital-info">
                <h2>CEDARS-SINAI MEDICAL CENTER</h2>
                <p>ENDOCRINOLOGY DIABETES AND METABOLISM</p>
              </div>
            </div>
          </div>
          <div className="q-title-row">
            <h1>NEW PATIENT QUESTIONNAIRE</h1>
            <div className="q-patient-id">
              <label>PATIENT I.D.</label>
              <input type="text" className="q-input-line" />
            </div>
          </div>
          <div className="q-instructions">
            <p><strong>Please complete this prior to your appointment and fax in advance to 310-423-0429. Please also bring the completed form to your appointment.</strong></p>
          </div>
        </div>

        <form className="q-form">
          <div className="q-section">
            <h3 className="q-section-title">GENERAL INFORMATION:</h3>
            <div className="q-grid-row">
              <div className="q-grid-col" style={{ flex: 2 }}>
                <label>Name:</label>
                <input type="text" className="q-input-line" />
              </div>
              <div className="q-grid-col" style={{ flex: 1 }}>
                <label>Language(s) spoken:</label>
                <input type="text" className="q-input-line" />
              </div>
            </div>
            <div className="q-grid-row">
              <div className="q-grid-col" style={{ flex: 1 }}>
                <label>Address:</label>
                <input type="text" className="q-input-line" />
              </div>
            </div>
            <div className="q-grid-row">
              <div className="q-grid-col" style={{ flex: 1 }}>
                <label>Daytime Phone #:</label>
                <input type="text" className="q-input-line" />
              </div>
              <div className="q-grid-col" style={{ flex: 1 }}>
                <label>Alternate Phone #:</label>
                <input type="text" className="q-input-line" />
              </div>
            </div>
            <div className="q-grid-row" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div className="q-grid-col" style={{ flex: 1 }}>
                <label>Date of Birth:</label>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <input type="text" className="q-input-line w-small" placeholder="MM" />/
                  <input type="text" className="q-input-line w-small" placeholder="DD" />/
                  <input type="text" className="q-input-line w-medium" placeholder="YYYY" />
                </div>
              </div>
              <div className="q-grid-col" style={{ flex: 0.5 }}>
                <label>Age:</label>
                <input type="text" className="q-input-line w-medium" />
              </div>
              <div className="q-grid-col" style={{ flex: 1.5 }}>
                <label>Email address <em>(optional)</em>:</label>
                <input type="email" className="q-input-line" />
              </div>
            </div>
            <div className="q-grid-row">
              <div className="q-grid-col" style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                <label>Can we contact you at this address for medical issues?</label>
                <div className="q-checkbox-group" style={{ marginLeft: '15px' }}>
                  <label><input type="radio" name="contact_ok" value="yes" /> Yes</label>
                  <label><input type="radio" name="contact_ok" value="no" /> No</label>
                </div>
              </div>
            </div>
            <div className="q-grid-row">
              <div className="q-grid-col" style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
                <label style={{ width: '80px', fontWeight: 'bold' }}>Ethnicity:</label>
                <div className="q-checkbox-group">
                  <label><input type="checkbox" /> Hispanic</label>
                  <label><input type="checkbox" /> Non Hispanic</label>
                </div>
              </div>
            </div>
            <div className="q-grid-row" style={{ marginTop: '5px' }}>
              <div className="q-grid-col" style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
                <label style={{ width: '80px', fontWeight: 'bold' }}>Race:</label>
                <div className="q-checkbox-group">
                  <label><input type="checkbox" /> Caucasian</label>
                  <label><input type="checkbox" /> Black</label>
                  <label><input type="checkbox" /> Asian</label>
                  <label><input type="checkbox" /> Indian</label>
                  <label><input type="checkbox" /> Native American</label>
                  <label><input type="checkbox" /> Other <input type="text" className="q-input-line w-medium" /></label>
                </div>
              </div>
            </div>
          </div>

          <div className="q-section">
            <h3 className="q-section-title">REFERRING DOCTOR:</h3>
            <table className="q-table">
              <thead>
                <tr>
                  <th>NAME</th>
                  <th>ADDRESS</th>
                  <th>PHONE NUMBER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><input type="text" className="q-input-blank" /></td>
                  <td><input type="text" className="q-input-blank" /></td>
                  <td><input type="text" className="q-input-blank" /></td>
                </tr>
              </tbody>
            </table>

            <div className="q-subsection" style={{ padding: '15px' }}>
              <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '10px' }}>Reason for visit:</label>
              <div className="q-checkbox-grid-3">
                <label><input type="checkbox" /> Diabetes Type 1</label>
                <label><input type="checkbox" /> Diabetes Type 2</label>
                <label><input type="checkbox" /> Diabetes in Pregnancy</label>
                <label><input type="checkbox" /> Weight management</label>
                <label><input type="checkbox" /> Hyperthyroidism</label>
                <label><input type="checkbox" /> PCOS</label>
                <label><input type="checkbox" /> Adrenal issues</label>
                <label><input type="checkbox" /> Hypothyroidism</label>
                <label><input type="checkbox" /> Prediabetes / diabetes prevention</label>
              </div>
              <div className="q-grid-row" style={{ marginTop: '10px' }}>
                <label>Other: </label>
                <input type="text" className="q-input-line" style={{ flex: 1 }} />
              </div>
            </div>
          </div>

          <div className="q-section">
            <h3 className="q-section-title">ARE YOU WILLING TO PARTICIPATE IN FUTURE RESEARCH ACTIVITIES?</h3>
            <div className="q-subsection" style={{ padding: '10px 15px' }}>
              <div className="q-checkbox-group" style={{ flexDirection: 'column', gap: '8px' }}>
                <label><input type="radio" name="research_optin" /> Yes, I would like to be contacted in the future to discuss potential research projects</label>
                <label><input type="radio" name="research_optin" /> No, I do not want to be contacted in the future for potential research projects</label>
              </div>
            </div>
          </div>

          <div className="q-section">
            <h3 className="q-section-title" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>ALLERGIES: <label style={{ fontSize: '13px', fontWeight: '500' }}><input type="checkbox" /> No Known Allergies</label></h3>
            <table className="q-table">
              <thead>
                <tr>
                  <th style={{ width: '50%' }}>MEDICINE</th>
                  <th style={{ width: '50%' }}>REACTION</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map(i => (
                  <tr key={i}>
                    <td><input type="text" className="q-input-blank" /></td>
                    <td><input type="text" className="q-input-blank" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="q-section">
            <h3 className="q-section-title" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>SURGICAL HISTORY <span style={{ fontSize: '13px', fontWeight: '500' }}>Please list surgeries you have had, date and hospital</span> <label style={{ fontSize: '13px', fontWeight: '500', marginLeft: 'auto' }}><input type="checkbox" /> None</label></h3>
            <table className="q-table">
              <thead>
                <tr>
                  <th style={{ width: '40%' }}>Surgery</th>
                  <th style={{ width: '25%' }}>Date</th>
                  <th style={{ width: '35%' }}>Location</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4].map(i => (
                  <tr key={i}>
                    <td><input type="text" className="q-input-blank" /></td>
                    <td><input type="text" className="q-input-blank" /></td>
                    <td><input type="text" className="q-input-blank" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="q-footer-actions">
            <button type="button" className="btn btn-cancel" onClick={() => navigate(-1)}>Cancel</button>
            <button type="button" className="btn btn-success" onClick={() => navigate('/forms/e-signature')}>Save & Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const title = location.pathname.includes('bulk') ? 'Bulk Forms' : 'Manage Forms';

  const formsList = [
    "Credit Card Authorization Form",
    "Dental Insurance Verification Form",
    "Driving License Form",
    "Financial Policy Insurance Form",
    "HIPAA and Release Authorization Form",
    "Medical History Form",
    "Patient Information Form",
    "Patient Information Update Form",
    "Patient Questionnaire – Giridhar"
  ];

  const handleFormClick = (formName) => {
    if (formName === "Patient Questionnaire – Giridhar") {
      navigate('/forms/patient-questionnaire');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>{title}</h1>
      </div>
      <div className="bulk-forms-grid">
        {formsList.map((formName, index) => (
          <div className="bulk-form-grid-card" key={index} onClick={() => handleFormClick(formName)}>
            <div className="bulk-form-card-header">
              <FaFileAlt className="form-doc-icon" />
              <button className="btn-icon bulk-form-edit-btn" title="Edit">
                <FaPen />
              </button>
            </div>
            <div className="bulk-form-card-body">
              <span className="bulk-form-name">{formName}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DefaultPage() {
  return (
    <div className="page-container">
      <h1>Patient Questionnaire</h1>
      <p>Welcome to the dashboard. Please select an option from the sidebar.</p>
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  );

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  return (
    <div className="app-theme neu-container">
      <BrowserRouter>
        <Routes>
          {!isAuthenticated ? (
            <Route path="*" element={<Login onLogin={handleLogin} />} />
          ) : (
            <Route path="/" element={<DashboardLayout onLogout={handleLogout} />}>
              <Route index element={<DefaultPage />} />
              <Route path="patients" element={<PatientsPage />} />
              <Route path="patients/:id" element={<PatientDetailsPage />} />
              <Route path="appointments" element={<AppointmentsPage />} />
              <Route path="front-desk" element={<div className="page-container"><h1>Front Desk</h1><p>Coming Soon...</p></div>} />
              <Route path="refill-requests" element={<div className="page-container"><h1>Refill Requests</h1><p>Coming Soon...</p></div>} />
              <Route path="clinic-logs" element={<div className="page-container"><h1>Clinic Availability Logs</h1><p>Coming Soon...</p></div>} />
              <Route path="manage-forms" element={<FormsPage />} />
              <Route path="bulk-forms" element={<FormsPage />} />
              <Route path="forms/patient-questionnaire" element={<PatientQuestionnaire />} />
              <Route path="physician-advisory" element={<PhysicianAdvisory />} />
              <Route path="forms/e-signature" element={<PatientESignature />} />
              <Route path="*" element={<DefaultPage />} />
            </Route>
          )}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
