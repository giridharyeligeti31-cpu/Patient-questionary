import './App.css';
import csLogo from './assets/cs-logo.jpg';

import { BrowserRouter, Routes, Route, NavLink, Outlet, useNavigate, useOutletContext, useParams, useLocation, Navigate } from 'react-router-dom';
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
  FaDownload,
  FaCheckCircle
} from 'react-icons/fa';
import html2pdf from 'html2pdf.js';
import Login from './Login';

const API_BASE_URL = 'http://localhost:5001';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function Sidebar() {
  const [isQuestionnaireOpen, setIsQuestionnaireOpen] = useState(true);

  return (
    <div className="sidebar neu-sidebar">
      <div className="sidebar-header">
        <h2>Clinic</h2>
      </div>
      <nav className="nav-menu">
        <NavLink to="/health-calendar" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
          <FaCalendarAlt className="nav-icon" />
          <span>Health Calendar</span>
        </NavLink>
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

        <NavLink to="/staff-management" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
          <FaUserMd className="nav-icon" />
          <span>Staff Management</span>
        </NavLink>

        <div style={{ marginTop: 'auto', padding: '20px 0' }}>
          <button
            className="neu-button"
            style={{ width: '100%', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}
            onClick={() => {
              localStorage.removeItem('isLoggedIn');
              window.location.href = '/login';
            }}
          >
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

function DashboardLayout() {
  const [patients, setPatients] = useState([]);

  return (
    <div className="container">
      <Sidebar />
      <div className="content">
        <Outlet context={{ patients, setPatients }} />
      </div>
    </div>
  );
}

function PatientsPage() {
  const { patients, setPatients } = useOutletContext();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    countryCode: '+1',
    phone: '',
    email: '',
    formAssigned: 'General Checkup Form'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({
      firstName: '',
      lastName: '',
      dob: '',
      countryCode: '+1',
      phone: '',
      email: '',
      formAssigned: 'General Checkup Form'
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.firstName && formData.lastName && formData.dob && formData.phone && formData.email) {
      setPatients([...patients, {
        id: Date.now().toString(),
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        dob: formData.dob,
        phone: `${formData.countryCode} ${formData.phone}`,
        formAssigned: formData.formAssigned,
        status: 'In Progress',
        forms: []
      }]);
      handleCloseModal();
    }
  };

  const handleDelete = (idToDelete) => {
    setPatients(patients.filter(patient => patient.id !== idToDelete));
  };

  const handleEdit = (patient) => {
    console.log("Edit patient clicked:", patient);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Patients ({patients.length})</h1>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => navigate('/manage-forms')}>Manage form</button>
          <button className="btn btn-primary" onClick={handleOpenModal}>+ Add patient</button>
        </div>
      </div>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email, or phone"
        />
      </div>

      <div className="table-container">
        {patients.length > 0 ? (
          <table className="patients-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>DOB</th>
                <th>Form Assigned</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <div className="patient-name-cell" onClick={() => navigate(`/patients/${patient.id}`)} style={{ cursor: 'pointer' }}>
                      <span className="patient-name">{patient.name}</span>
                    </div>
                  </td>
                  <td>{patient.email}</td>
                  <td>{patient.dob}</td>
                  <td>
                    <span className="form-badge">{patient.formAssigned}</span>
                  </td>
                  <td>
                    <span className={`status-badge status-${patient.status.toLowerCase().replace(' ', '-')}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="neu-button btn-primary" style={{ padding: '8px 12px', fontSize: '12px' }}>
                        Send Questionnaire
                      </button>
                      <button className="neu-button btn-secondary" style={{ padding: '8px 12px', fontSize: '12px' }}>
                        Sync Now
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <p>No patients found. Add a new patient to get started.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card neu-card">
            <div className="modal-header">
              <h2>Add New Patient</h2>
              <p>Enter patient information to add a new patient to the system.</p>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group half-width">
                  <label>First Name <span className="required">*</span></label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="neu-input"
                    placeholder="First Name"
                    required
                  />
                </div>
                <div className="form-group half-width">
                  <label>Last Name <span className="required">*</span></label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="neu-input"
                    placeholder="Last Name"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group half-width">
                  <label>Email Address <span className="required">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="neu-input"
                    placeholder="Email Address"
                    required
                  />
                </div>
                <div className="form-group half-width">
                  <label>Date of Birth <span className="required">*</span></label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="neu-input"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group half-width phone-group">
                  <label>Phone Number <span className="required">*</span></label>
                  <div className="phone-input-wrapper">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="country-select"
                    >
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+91">+91</option>
                      <option value="+61">+61</option>
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="neu-input"
                      placeholder="Phone Number"
                      required
                    />
                  </div>
                </div>
                <div className="form-group half-width">
                  <label>Form Assigned <span className="required">*</span></label>
                  <select
                    name="formAssigned"
                    value={formData.formAssigned}
                    onChange={handleChange}
                    className="country-select form-select"
                    style={{ width: '100%', paddingLeft: '20px' }}
                    required
                  >
                    <option value="General Checkup Form">General Checkup Form</option>
                    <option value="Insurance Form">Insurance Form</option>
                    <option value="Consent Form">Consent Form</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-cancel" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-success">Add Patient</button>
              </div>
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
    } else if (formName === "Medical History Form") {
      navigate('/forms/medical-history');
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

function HealthCalendarPage() {
  const [appointment, setAppointment] = useState({
    patientName: '',
    appointmentDate: '',
    appointmentTime: '',
    description: ''
  });

  const [connectionStatus, setConnectionStatus] = useState('checking');

  useEffect(() => {
    const verifyConnection = async () => {
      console.log(`Pinging backend at: ${API_BASE_URL}/api/verify-connection`);
      try {
        const response = await fetch(`${API_BASE_URL}/api/verify-connection`, {
          method: 'GET',
        });
        if (response.ok) {
          console.log('Backend connection successful');
          setConnectionStatus('online');
        } else {
          console.warn(`Backend returned status ${response.status}: ${response.statusText}`);
          setConnectionStatus('offline');
        }
      } catch (error) {
        console.error('Backend connection error:', error);
        setConnectionStatus('offline');
      }
    };

    verifyConnection();
  }, []);

  const handleChange = (e) => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/schedule-appointment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointment),
      });

      if (response.ok) {
        const data = await response.json();
        alert(data.message || 'Appointment scheduled and created in Google Calendar successfully!');
        setAppointment({
          patientName: '',
          appointmentDate: '',
          appointmentTime: '',
          description: ''
        });
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to schedule appointment. Please check if the server is running.');
    }
  };

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Health Calendar</h1>
        <div className={`server-badge server-${connectionStatus}`}>
          <div className="status-dot"></div>
          {connectionStatus === 'checking' ? 'Checking Connection...' :
            connectionStatus === 'online' ? 'Online' : 'Offline'}
        </div>
      </div>

      <div className="neu-card" style={{
        maxWidth: '500px',
        width: '100%',
        margin: '0 auto',
        padding: '1.5rem',
        boxSizing: 'border-box',
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
        borderRadius: '0.5rem'
      }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--text-main)', textAlign: 'center' }}>Schedule Appointment</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-main)' }}>Patient Name</label>
            <input
              type="text"
              name="patientName"
              value={appointment.patientName}
              onChange={handleChange}
              className="neu-input"
              style={{ width: '100%', boxSizing: 'border-box' }}
              placeholder="Enter patient name"
              required
            />
          </div>

          <div className="form-row" style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div className="form-group" style={{ flex: '1 1 180px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-main)' }}>Date</label>
              <input
                type="date"
                name="appointmentDate"
                value={appointment.appointmentDate}
                onChange={handleChange}
                className="neu-input"
                style={{ width: '100%', boxSizing: 'border-box' }}
                required
              />
            </div>
            <div className="form-group" style={{ flex: '1 1 180px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-main)' }}>Time</label>
              <input
                type="time"
                name="appointmentTime"
                value={appointment.appointmentTime}
                onChange={handleChange}
                className="neu-input"
                style={{ width: '100%', boxSizing: 'border-box' }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-main)' }}>Description</label>
            <textarea
              name="description"
              value={appointment.description}
              onChange={handleChange}
              className="neu-input"
              style={{
                minHeight: '80px',
                resize: 'vertical',
                width: '100%',
                boxSizing: 'border-box'
              }}
              placeholder="Brief description of the visit"
            ></textarea>
          </div>

          <button type="submit" className="neu-button btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>
            Schedule Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

function MedicalHistoryForm() {
  const navigate = useNavigate();
  const reportRef = useRef();
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    telephone: '',
    referringPhysician: '',
    causeOfProblem: '',
    medicalHistory: {
      diabetes: false,
      highBloodPressure: false,
      heartDisease: false,
      cancer: false,
      thyroid: false,
      asthma: false,
      other: ''
    },
    surgeries: [{ procedure: '', date: '' }],
    medications: [{ name: '', dosage: '', frequency: '' }]
  });

  const [formStatus, setFormStatus] = useState('In Progress');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const isCompleted =
      formData.fullName.trim() !== '' &&
      formData.dob !== '' &&
      formData.telephone.trim() !== '' &&
      formData.referringPhysician.trim() !== '' &&
      formData.causeOfProblem.trim() !== '' &&
      (formData.surgeries.some(s => s.procedure.trim() !== '') || formData.surgeries.length === 0) &&
      (formData.medications.some(m => m.name.trim() !== '') || formData.medications.length === 0);

    setFormStatus(isCompleted ? 'Completed' : 'In Progress');
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      medicalHistory: { ...prev.medicalHistory, [name]: checked }
    }));
  };

  const handleTableChange = (section, index, field, value) => {
    const updatedSection = [...formData[section]];
    updatedSection[index][field] = value;
    setFormData(prev => ({ ...prev, [section]: updatedSection }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const addRow = (section) => {
    const newRow = section === 'surgeries' ? { procedure: '', date: '' } : { name: '', dosage: '', frequency: '' };
    setFormData(prev => ({ ...prev, [section]: [...prev[section], newRow] }));
  };

  const handleDownloadAndEmailReport = async () => {
    setIsSubmitting(true);
    const element = reportRef.current;

    // Temporarily apply white background for capture
    const originalBg = element.style.backgroundColor;
    const originalShadow = element.style.boxShadow;
    element.style.backgroundColor = '#ffffff';
    element.style.boxShadow = 'none';

    const opt = {
      margin: 10,
      filename: `Medical_Report_${formData.fullName.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // 1. Generate PDF as blob for sending to backend
      const pdfBlob = await html2pdf().from(element).set(opt).output('blob');

      // 2. Local Download
      html2pdf().from(element).set(opt).save();

      // 3. Send to Backend
      const formDataToSend = new FormData();
      formDataToSend.append('pdf', pdfBlob, opt.filename);
      formDataToSend.append('fullName', formData.fullName);

      const response = await fetch(`${API_BASE_URL}/send-medical-report`, {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setToastMessage('Report downloaded and emailed successfully!');
      } else {
        setToastMessage('Report downloaded BUT failed to email. Please check server.');
      }
    } catch (error) {
      console.error('Error in PDF/Email process:', error);
      setToastMessage('An error occurred during process.');
    } finally {
      // Restore styles
      element.style.backgroundColor = originalBg;
      element.style.boxShadow = originalShadow;
      setIsSubmitting(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    }
  };

  return (
    <div className="page-container questionnaire-page">
      <div className="page-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          &larr; Back
        </button>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          {formStatus === 'Completed' ? (
            <button
              className="btn btn-primary"
              onClick={handleDownloadAndEmailReport}
              disabled={isSubmitting}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: isSubmitting ? 0.7 : 1 }}
              title="Download and Email Medical Report"
            >
              <FaDownload /> {isSubmitting ? 'Processing...' : 'Download & Email Report'}
            </button>
          ) : (
            <div
              className="btn btn-disabled"
              title="Please fill all fields to download"
              style={{ cursor: 'not-allowed', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <FaDownload /> Download & Email Report
            </div>
          )}

          <div className={`status-badge ${formStatus.toLowerCase().replace(' ', '-')}`} style={{
            padding: '8px 16px',
            borderRadius: '20px',
            fontWeight: 'bold',
            fontSize: '14px',
            backgroundColor: formStatus === 'Completed' ? '#dcfce7' : '#fef9c3',
            color: formStatus === 'Completed' ? '#166534' : '#854d0e',
            border: `1px solid ${formStatus === 'Completed' ? '#166534' : '#854d0e'}`
          }}>
            Status: {formStatus}
          </div>
        </div>
      </div>

      <div className="questionnaire-card" ref={reportRef}>
        <div className="q-header">
          <div className="q-hospital-header">
            <div className="q-logo-name-container">
              <img src={csLogo} alt="Cedars-Sinai Logo" className="q-hospital-logo" />
              <div className="q-hospital-info">
                <h2>CEDARS-SINAI MEDICAL CENTER</h2>
                <p>PATIENT MEDICAL HISTORY REPORT</p>
              </div>
            </div>
          </div>
          <h1>MEDICAL HISTORY FORM</h1>
        </div>

        <section className="report-section">
          <h3>I. PERSONAL INFORMATION</h3>
          <div className="report-grid">
            <div className="report-field">
              <label>FULL NAME:</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="q-input" style={{ flex: 1 }} />
            </div>
            <div className="report-field">
              <label>DATE OF BIRTH:</label>
              <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="q-input" />
            </div>
          </div>
          <div className="report-grid">
            <div className="report-field">
              <label>TELEPHONE:</label>
              <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} className="q-input" />
            </div>
            <div className="report-field">
              <label>REFERRING PHYSICIAN:</label>
              <input type="text" name="referringPhysician" value={formData.referringPhysician} onChange={handleChange} className="q-input" />
            </div>
          </div>
        </section>

        <section className="report-section">
          <h3>II. CAUSE OF CURRENT PROBLEM</h3>
          <textarea
            name="causeOfProblem"
            value={formData.causeOfProblem}
            onChange={handleChange}
            className="q-input"
            style={{ width: '100%', minHeight: '80px', marginTop: '10px' }}
            placeholder="Describe the reason for your visit..."
          />
        </section>

        <section className="report-section">
          <h3>III. PAST MEDICAL HISTORY</h3>
          <div className="checkbox-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '10px' }}>
            {Object.keys(formData.medicalHistory).filter(k => k !== 'other').map(key => (
              <label key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', textTransform: 'capitalize' }}>
                <input type="checkbox" name={key} checked={formData.medicalHistory[key]} onChange={handleCheckboxChange} />
                {key.replace(/([A-Z])/g, ' $1')}
              </label>
            ))}
          </div>
        </section>

        <section className="report-section">
          <h3>IV. PREVIOUS SURGERIES</h3>
          <table className="report-table">
            <thead>
              <tr>
                <th>PROCEDURE / OPERATION</th>
                <th style={{ width: '150px' }}>DATE</th>
              </tr>
            </thead>
            <tbody>
              {formData.surgeries.map((row, idx) => (
                <tr key={idx}>
                  <td><input type="text" value={row.procedure} onChange={(e) => handleTableChange('surgeries', idx, 'procedure', e.target.value)} className="q-input" style={{ border: 'none', background: 'transparent' }} /></td>
                  <td><input type="text" value={row.date} onChange={(e) => handleTableChange('surgeries', idx, 'date', e.target.value)} className="q-input" style={{ border: 'none', background: 'transparent' }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" onClick={() => addRow('surgeries')} className="btn-add-row">+ Add Procedure</button>
        </section>

        <section className="report-section">
          <h3>V. CURRENT MEDICATIONS</h3>
          <table className="report-table">
            <thead>
              <tr>
                <th>MEDICATION NAME</th>
                <th>DOSAGE</th>
                <th>FREQUENCY</th>
              </tr>
            </thead>
            <tbody>
              {formData.medications.map((row, idx) => (
                <tr key={idx}>
                  <td><input type="text" value={row.name} onChange={(e) => handleTableChange('medications', idx, 'name', e.target.value)} className="q-input" style={{ border: 'none', background: 'transparent' }} /></td>
                  <td><input type="text" value={row.dosage} onChange={(e) => handleTableChange('medications', idx, 'dosage', e.target.value)} className="q-input" style={{ border: 'none', background: 'transparent' }} /></td>
                  <td><input type="text" value={row.frequency} onChange={(e) => handleTableChange('medications', idx, 'frequency', e.target.value)} className="q-input" style={{ border: 'none', background: 'transparent' }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" onClick={() => addRow('medications')} className="btn-add-row">+ Add Medication</button>
        </section>

        <div className="q-footer" style={{ marginTop: '50px', borderTop: '1px solid #000', paddingTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <label style={{ fontWeight: 'bold' }}>PATIENT SIGNATURE:</label>
            <div style={{ borderBottom: '1px solid #000', width: '300px', height: '30px', marginTop: '10px' }}></div>
          </div>
          <div>
            <label style={{ fontWeight: 'bold' }}>DATE:</label>
            <div style={{ borderBottom: '1px solid #000', width: '150px', height: '30px', marginTop: '10px' }}></div>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="toast-notification" style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: toastMessage.includes('BUT failed') ? '#991b1b' : '#166534',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          zIndex: 1000,
          animation: 'slideIn 0.3s ease-out'
        }}>
          {toastMessage.includes('BUT failed') ? <FaPen /> : <FaCheckCircle />} {toastMessage}
        </div>
      )}
    </div>
  );
}

function DefaultPage() {
  const [connectionStatus, setConnectionStatus] = useState('checking');

  useEffect(() => {
    const verifyConnection = async () => {
      console.log(`Pinging backend at: ${API_BASE_URL}/api/verify-connection`);
      try {
        const response = await fetch(`${API_BASE_URL}/api/verify-connection`, {
          method: 'GET',
        });
        if (response.ok) {
          console.log('Backend connection successful');
          setConnectionStatus('online');
        } else {
          console.warn(`Backend returned status ${response.status}: ${response.statusText}`);
          setConnectionStatus('offline');
        }
      } catch (error) {
        console.error('Backend connection error:', error);
        setConnectionStatus('offline');
      }
    };

    verifyConnection();
  }, []);

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Patient Questionnaire</h1>
        <div className={`server-badge server-${connectionStatus}`}>
          <div className="status-dot"></div>
          {connectionStatus === 'checking' ? 'Checking...' :
            connectionStatus === 'online' ? 'Online' : 'Offline'}
        </div>
      </div>
      <p>Welcome to the dashboard. Please select an option from the sidebar.</p>
    </div>
  );
}

function App() {
  return (
    <div className="app-theme neu-container">
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DefaultPage />} />
            <Route path="health-calendar" element={<HealthCalendarPage />} />
            <Route path="patients" element={<PatientsPage />} />
            <Route path="patients/:id" element={<PatientDetailsPage />} />
            <Route path="manage-forms" element={<FormsPage />} />
            <Route path="bulk-forms" element={<FormsPage />} />
            <Route path="forms/patient-questionnaire" element={<PatientQuestionnaire />} />
            <Route path="forms/medical-history" element={<MedicalHistoryForm />} />
            <Route path="forms/e-signature" element={<PatientESignature />} />
            <Route path="*" element={<DefaultPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
