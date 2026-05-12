import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaInfoCircle,
  FaCalendar,
  FaVenusMars,
  FaFlag,
  FaTint,
  FaSignature,
  FaChevronDown,
  FaChevronUp,
  FaBell,
  FaBook,
  FaChartLine,
  FaCreditCard,
  FaFileAlt,
  FaHome,
  FaGraduationCap,
  FaShoppingCart,
  FaTachometerAlt,
  FaTimes
} from "react-icons/fa";
import {
  FiEdit2,
  FiUpload,
  FiFile
} from "react-icons/fi";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { UserContext } from "../context/UserContext";
import axios from "axios";

// API Configuration
const API_BASE_URL = 'http://157.66.191.24:3031/api/website';
const FILE_URL = import.meta.env.VITE_API_FILE_URL;

// API Functions using axios
const fetchUserProfile = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_BASE_URL}/getUser_Profile`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    toast.error('Failed to fetch profile data');
    return null;
  }
};

const updateBasicInfo = async (data) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_BASE_URL}/basicInformation`, data, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating basic info:', error);
    toast.error('Failed to update basic information');
    return null;
  }
};

const updatePersonalDetails = async (formData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_BASE_URL}/personalDetails`, formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating personal details:', error);
    toast.error('Failed to update personal details');
    return null;
  }
};

const updateAddressDetails = async (data) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_BASE_URL}/addressDetails`, data, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating address:', error);
    toast.error('Failed to update address');
    return null;
  }
};

const updateEducationDetails = async (formData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_BASE_URL}/educationDetails`, formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating education:', error);
    toast.error('Failed to update education details');
    return null;
  }
};

const updateProfileImage = async (imageFile) => {
  try {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('user_image', imageFile);

    const response = await axios.post(`${API_BASE_URL}/updateUserProfile`, formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating profile image:', error);
    toast.error('Failed to update profile image');
    return null;
  }
};

// Fetch additional data functions
const fetchUserCourses = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_BASE_URL}/getUserCourses`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching courses:', error);
    return { data: [] };
  }
};

const fetchPaymentHistory = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_BASE_URL}/paymentHistory`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching payment history:', error);
    return { data: [] };
  }
};

const fetchPurchaseHistory = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_BASE_URL}/purchaseHistory`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching purchase history:', error);
    return { data: [] };
  }
};

// Modal Components
const BasicInfoModal = ({ isOpen, onClose, userData, onSave }) => {
  const [formData, setFormData] = useState({
    name: userData?.name || '',
    email: userData?.email || '',
    rollNumber: userData?.rollNumber || '',
    about: userData?.about || '',
    dateOfJoining: userData?.dateOfJoining ?
      new Date(userData.dateOfJoining).toISOString().split('T')[0] : ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    await onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(135deg,#667eea,#764ba2)',
          borderRadius: '16px 16px 0 0',
          color: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaUser size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontWeight: '700', fontSize: '1.3rem' }}>
                Edit Basic Information
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
                Update your basic details
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1.5rem',
              padding: '8px'
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '24px' }}>
          <div className="row g-3">
            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Roll Number
                </label>
                <input
                  type="text"
                  value={formData.rollNumber}
                  onChange={(e) => handleChange('rollNumber', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Date of Joining
                </label>
                <input
                  type="date"
                  value={formData.dateOfJoining}
                  onChange={(e) => handleChange('dateOfJoining', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>

            <div className="col-12">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  About
                </label>
                <textarea
                  value={formData.about}
                  onChange={(e) => handleChange('about', e.target.value)}
                  rows="4"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s',
                    resize: 'vertical'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 24px',
              borderRadius: '10px',
              border: '2px solid #e2e8f0',
              background: 'white',
              color: '#4a5568',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.borderColor = '#cbd5e0'}
            onMouseLeave={(e) => e.target.style.borderColor = '#e2e8f0'}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              padding: '12px 32px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg,#667eea,#764ba2)',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem',
              transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
            onMouseEnter={(e) => e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)'}
            onMouseLeave={(e) => e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)'}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const PersonalDetailsModal = ({ isOpen, onClose, userData, onSave }) => {
  const [signatureFile, setSignatureFile] = useState(null);
  const [signaturePreview, setSignaturePreview] = useState(
    userData?.sign
      ? `http://157.66.191.24:3031/uploads/${userData.sign}`
      : "https://dummyimage.com/300x120/edf2f7/718096&text=No+Signature"
  );

  const [formData, setFormData] = useState({
    dateOfBirth: userData?.dateOfBirth ?
      new Date(userData.dateOfBirth).toISOString().split('T')[0] : '',
    gender: userData?.gender || '',
    nationality: userData?.nationality || '',
    bloodGroup: userData?.bloodGroup || '',
    aadharNumber: userData?.aadharNumber || ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) formDataToSend.append(key, value);
    });
    if (signatureFile) {
      formDataToSend.append("sign", signatureFile);
    }

    await onSave(formDataToSend);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(135deg,#667eea,#764ba2)',
          borderRadius: '16px 16px 0 0',
          color: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaUser size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontWeight: '700', fontSize: '1.3rem' }}>
                Edit Personal Details
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
                Update your personal information
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1.5rem',
              padding: '8px'
            }}
          >
            <FaTimes />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <div className="row g-3">
            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Gender
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s',
                    backgroundColor: 'white'
                  }}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Nationality
                </label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => handleChange('nationality', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Blood Group
                </label>
                <input
                  type="text"
                  value={formData.bloodGroup}
                  onChange={(e) => handleChange('bloodGroup', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-12">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Aadhar Number
                </label>
                <input
                  type="text"
                  value={formData.aadharNumber}
                  onChange={(e) => handleChange('aadharNumber', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-12">
              <div style={{ marginBottom: '16px' }}>
                {/* SIGNATURE PREVIEW */}
                <div style={{ textAlign: "center", marginBottom: "12px" }}>
                  <img
                    src={signaturePreview}
                    alt="Signature Preview"
                    style={{
                      maxWidth: "100%",
                      height: "80px",
                      objectFit: "contain",
                      border: "1px dashed #cbd5e0",
                      borderRadius: "8px",
                      padding: "6px",
                      background: "#f8fafc"
                    }}
                  />
                </div>

                <label
                  style={{
                    display: 'block',
                    border: '2px dashed #cbd5e0',
                    borderRadius: '10px',
                    padding: '20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#667eea'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#cbd5e0'}
                >
                  <FiUpload size={24} style={{ color: '#a0aec0', marginBottom: '8px' }} />

                  <p style={{ margin: 0, color: '#718096' }}>
                    {signatureFile ? signatureFile.name : 'Click to upload signature file'}
                  </p>

                  <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#a0aec0' }}>
                    PNG, JPG, PDF up to 5MB
                  </p>

                  {/* 🔥 REAL FILE INPUT */}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (!file) return;

                      setSignatureFile(file);
                      setSignaturePreview(URL.createObjectURL(file));
                    }}
                  />
                </label>
              </div>
            </div>

          </div>
        </div>

        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 24px',
              borderRadius: '10px',
              border: '2px solid #e2e8f0',
              background: 'white',
              color: '#4a5568',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              padding: '12px 32px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg,#667eea,#764ba2)',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const AddressDetailsModal = ({ isOpen, onClose, userData, onSave }) => {
  const [formData, setFormData] = useState({
    address: userData?.address || '',
    stateName: userData?.stateName || '',
    cityName: userData?.cityName || '',
    pincode: userData?.pincode || ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    await onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(135deg,#667eea,#764ba2)',
          borderRadius: '16px 16px 0 0',
          color: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaHome size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontWeight: '700', fontSize: '1.3rem' }}>
                Edit Address Details
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
                Update your address information
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1.5rem',
              padding: '8px'
            }}
          >
            <FaTimes />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <div className="row g-3">
            <div className="col-12">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  rows="3"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s',
                    resize: 'vertical'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  State
                </label>
                <input
                  type="text"
                  value={formData.stateName}
                  onChange={(e) => handleChange('stateName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  City
                </label>
                <input
                  type="text"
                  value={formData.cityName}
                  onChange={(e) => handleChange('cityName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Pincode
                </label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => handleChange('pincode', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 24px',
              borderRadius: '10px',
              border: '2px solid #e2e8f0',
              background: 'white',
              color: '#4a5568',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              padding: '12px 32px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg,#667eea,#764ba2)',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const EducationDetailsModal = ({ isOpen, onClose, userData, onSave }) => {
  const [collegeResult, setCollegeResult] = useState(null);
  const [xiiResult, setXiiResult] = useState(null);
  const [xResult, setXResult] = useState(null);

  const [formData, setFormData] = useState({
    collegeName: userData?.collegeName || '',
    clzMark: userData?.clzMark || '',
    schoolName: userData?.schoolName || '',
    xiiMark: userData?.xiiMark || '',
    xMark: userData?.xMark || ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) formDataToSend.append(key, value);
    });
    if (xiiResult) {
      formDataToSend.append("xiiResult", xiiResult);
    }

    if (xResult) {
      formDataToSend.append("xResult", xResult);
    }

    if (collegeResult) {
      formDataToSend.append("clzResult", collegeResult);
    }
    await onSave(formDataToSend);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '700px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(135deg,#667eea,#764ba2)',
          borderRadius: '16px 16px 0 0',
          color: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaGraduationCap size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontWeight: '700', fontSize: '1.3rem' }}>
                Edit Education Details
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
                Update your educational qualifications
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1.5rem',
              padding: '8px'
            }}
          >
            <FaTimes />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <h4 style={{ color: '#4a5568', marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #e2e8f0' }}>
            Higher Education
          </h4>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  College/University Name
                </label>
                <input
                  type="text"
                  value={formData.collegeName}
                  onChange={(e) => handleChange('collegeName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  Marks/Grade
                </label>
                <input
                  type="text"
                  value={formData.clzMark}
                  onChange={(e) => handleChange('clzMark', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-12">
              <div style={{ marginBottom: '16px' }}>
                <label
                  style={{
                    display: 'block',
                    marginBottom: '6px',
                    fontWeight: '600',
                    color: '#4a5568'
                  }}
                >
                  College Result Document
                </label>

                <label
                  style={{
                    border: '2px dashed #cbd5e0',
                    borderRadius: '10px',
                    padding: '20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'block'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#667eea'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#cbd5e0'}
                >
                  <FiUpload size={24} style={{ color: '#a0aec0', marginBottom: '8px' }} />

                  <p style={{ margin: 0, color: '#718096' }}>
                    {collegeResult
                      ? collegeResult.name
                      : 'Upload College Result (PDF/Image)'}
                  </p>

                  <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#a0aec0' }}>
                    Max file size: 5MB
                  </p>

                  {/* 🔥 REAL FILE INPUT */}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    hidden
                    onChange={(e) => setCollegeResult(e.target.files[0])}
                  />
                </label>
              </div>
            </div>

          </div>

          <h4 style={{ color: '#4a5568', marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #e2e8f0' }}>
            School Education
          </h4>
          <div className="row g-3">
            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  School Name
                </label>
                <input
                  type="text"
                  value={formData.schoolName}
                  onChange={(e) => handleChange('schoolName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  XII Marks/Grade
                </label>
                <input
                  type="text"
                  value={formData.xiiMark}
                  onChange={(e) => handleChange('xiiMark', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  fontWeight: '600',
                  color: '#4a5568'
                }}>
                  X Marks/Grade
                </label>
                <input
                  type="text"
                  value={formData.xMark}
                  onChange={(e) => handleChange('xMark', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}
                />
              </div>
            </div>

            <div className="col-12">
              <div style={{ marginBottom: '16px' }}>
                <label
                  style={{
                    display: 'block',
                    marginBottom: '6px',
                    fontWeight: '600',
                    color: '#4a5568'
                  }}
                >
                  Upload School Documents
                </label>

                <div className="row g-3">
                  {/* XII RESULT */}
                  <div className="col-md-6">
                    <label
                      style={{
                        border: '2px dashed #cbd5e0',
                        borderRadius: '10px',
                        padding: '15px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        display: 'block',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#667eea'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#cbd5e0'}
                    >
                      <FiFile size={20} style={{ color: '#a0aec0', marginBottom: '6px' }} />

                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#718096' }}>
                        {xiiResult ? xiiResult.name : 'Upload XII Result'}
                      </p>

                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        hidden
                        onChange={(e) => setXiiResult(e.target.files[0])}
                      />
                    </label>
                  </div>

                  {/* X RESULT */}
                  <div className="col-md-6">
                    <label
                      style={{
                        border: '2px dashed #cbd5e0',
                        borderRadius: '10px',
                        padding: '15px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        display: 'block',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#667eea'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#cbd5e0'}
                    >
                      <FiFile size={20} style={{ color: '#a0aec0', marginBottom: '6px' }} />

                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#718096' }}>
                        {xResult ? xResult.name : 'Upload X Result'}
                      </p>

                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        hidden
                        onChange={(e) => setXResult(e.target.files[0])}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 24px',
              borderRadius: '10px',
              border: '2px solid #e2e8f0',
              background: 'white',
              color: '#4a5568',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              padding: '12px 32px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg,#667eea,#764ba2)',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const ImagePreviewModal = ({ isOpen, onClose, src }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.7)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10000
    }}>
      <div style={{
        background: "#fff",
        padding: 12,
        borderRadius: 12,
        maxWidth: "90%",
        maxHeight: "90%",
        position: "relative"
      }}>
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: -10,
            right: -10,
            background: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: 32,
            height: 32,
            cursor: "pointer"
          }}
        >
          ✕
        </button>

        <img
          src={src}
          alt="preview"
          style={{
            maxWidth: "100%",
            maxHeight: "80vh",
            borderRadius: 10,
            objectFit: "contain"
          }}
        />
      </div>
    </div>
  );
};

// Main Component
export default function Profile() {
  const { updateAdminImage } = useContext(UserContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("DESHBOARD");
  const [openSections, setOpenSections] = useState({
    basic: true,
    personal: false,
    address: false,
    education: false
  });

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [payments, setPayments] = useState([]);
  const [purchases, setPurchases] = useState([]);

  // Modal states
  const [showBasicModal, setShowBasicModal] = useState(false);
  const [showPersonalModal, setShowPersonalModal] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showEducationModal, setShowEducationModal] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const openPreview = (fileName) => {
    const BASE = "http://157.66.191.24:3031/uploads/";
    setPreviewImage(
      fileName ? BASE + fileName : "https://dummyimage.com/600x400/edf2f7/718096&text=No+Image"
    );
    setShowPreview(true);
  };

  const getProfile = async () => {
    const data = await fetchUserProfile();
    if (data?.success) {
      const imageName = data.data.user_image;
      const fullImageUrl = imageName ? `${FILE_URL}${imageName}` : null;
      updateAdminImage(fullImageUrl);
    }
  };

  // Fetch user data on component mount
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    setLoading(true);
    const result = await fetchUserProfile();
    if (result && result.data) {
      setUserData(result.data);
    }
    setLoading(false);
  };

  // Fetch data based on active tab
  useEffect(() => {
    if (activeTab === "COURSES") {
      fetchCourses();
    } else if (activeTab === "PAYMENT") {
      fetchPayments();
    } else if (activeTab === "PURCHASE") {
      fetchPurchases();
    }
  }, [activeTab]);

  const fetchCourses = async () => {
    const result = await fetchUserCourses();
    if (result?.data) {
      setCourses(result.data);
    }
  };

  const fetchPayments = async () => {
    const result = await fetchPaymentHistory();
    if (result?.data) {
      setPayments(result.data);
    }
  };

  const fetchPurchases = async () => {
    const result = await fetchPurchaseHistory();
    if (result?.data) {
      setPurchases(result.data);
    }
  };

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Save handlers
  const handleSaveBasicInfo = async (data) => {
    const result = await updateBasicInfo(data);
    if (result && result.data) {
      setUserData(result.data);
      toast.success('Basic information updated successfully!');
    }
  };

  const handleSavePersonalDetails = async (formData) => {
    const result = await updatePersonalDetails(formData);
    if (result && result.data) {
      setUserData(result.data);
      toast.success('Personal details updated successfully!');
    }
  };

  const handleSaveAddressDetails = async (data) => {
    const result = await updateAddressDetails(data);
    if (result && result.data) {
      setUserData(result.data);
      toast.success('Address updated successfully!');
    }
  };

  const handleSaveEducationDetails = async (formData) => {
    const result = await updateEducationDetails(formData);
    if (result && result.data) {
      setUserData(result.data);
      toast.success('Education details updated successfully!');
    }
  };

  // Profile image update handler
  const handleProfileImageUpdate = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const result = await updateProfileImage(file);

    if (result?.data?.user_image) {
      setUserData(result.data);
      const fullImageUrl = `${FILE_URL}${result.data.user_image}`;
      updateAdminImage(fullImageUrl);
      toast.success("Profile image updated successfully!");
    }
  };

  const tabs = [
    { id: "DESHBOARD", label: "Dashboard", icon: <FaTachometerAlt /> },
    { id: "INFO", label: "Personal Info", icon: <FaUser /> },
    { id: "COURSES", label: "My Courses", icon: <FaBook /> },
    { id: "PAYMENT", label: "Subscription", icon: <FaCreditCard /> },
    { id: "PURCHASE", label: "Purchase History", icon: <FaShoppingCart /> },
    { id: "Accesscode", label: "Refferal Code", icon: <FaChartLine /> },
  ];

  // Calculate dashboard stats from real data
  const dashboardStats = [
    {
      title: "My Courses",
      value: courses.length || 0,
      icon: <FaBook />,
      color: "#6366f1",
    },
    {
      title: "Active Subscription",
      value: userData?.subscriptionStatus || "Basic",
      icon: <FaCreditCard />,
      color: "#16a34a",
    },
    {
      title: "Total Spent",
      value: `₹${payments
        .filter(p => p.status === "Paid")
        .reduce((sum, p) => sum + parseFloat(p.amount.replace('₹', '').replace(',', '') || 0), 0)
        .toLocaleString('en-IN')}`,
      icon: <FaShoppingCart />,
      color: "#f59e0b",
    },
    {
      title: "Pending Payments",
      value: payments.filter(p => p.status !== "Paid").length,
      icon: <FaBell />,
      color: "#ef4444",
    },
  ];

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* Modals */}
      <ImagePreviewModal
        isOpen={showPreview}
        src={previewImage}
        onClose={() => setShowPreview(false)}
      />

      <BasicInfoModal
        isOpen={showBasicModal}
        onClose={() => setShowBasicModal(false)}
        userData={userData}
        onSave={handleSaveBasicInfo}
      />

      <PersonalDetailsModal
        isOpen={showPersonalModal}
        onClose={() => setShowPersonalModal(false)}
        userData={userData}
        onSave={handleSavePersonalDetails}
      />

      <AddressDetailsModal
        isOpen={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        userData={userData}
        onSave={handleSaveAddressDetails}
      />

      <EducationDetailsModal
        isOpen={showEducationModal}
        onClose={() => setShowEducationModal(false)}
        userData={userData}
        onSave={handleSaveEducationDetails}
      />

      <div className="container-fluid py-4">
        <div className="row">
          {/* Left Sidebar - Tabs */}
          <div className="col-lg-3 col-md-4 mb-4">
            <div
              className="card border-0 shadow-sm"
              style={{
                borderRadius: 18,
                position: "sticky",
                top: 80,
                overflow: "hidden",
              }}
            >
              <div
                className="text-center p-4"
                style={{
                  background: "linear-gradient(135deg,#667eea,#764ba2)",
                  color: "#fff",
                }}
              >
                <div className="position-relative d-inline-block">
                  <img
                    src={userData?.user_image ?
                      `http://157.66.191.24:3031/uploads/${userData.user_image}` :
                      "https://i.pravatar.cc/150?img=12"}
                    alt="profile"
                    style={{
                      width: 90,
                      height: 90,
                      borderRadius: "50%",
                      border: "4px solid #fff",
                      marginBottom: 10,
                    }}
                  />
                  <label htmlFor="profile-image-upload" style={{
                    position: "absolute",
                    bottom: "10px",
                    right: "0",
                    backgroundColor: "#667eea",
                    border: "2px solid white",
                    borderRadius: "50%",
                    width: "28px",
                    height: "28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    cursor: "pointer"
                  }}>
                    <FiEdit2 size={12} />
                  </label>
                  <input
                    id="profile-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageUpdate}
                    style={{ display: 'none' }}
                  />
                </div>
                <h5 className="fw-bold mb-1">{userData?.name || "Loading..."}</h5>
                <p style={{ fontSize: 13, opacity: 0.9 }}>
                  {userData?.email || "Loading..."}
                </p>
                <span
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    padding: "5px 14px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Student ID: {userData?._id?.substring(0, 8) || "Loading..."}
                </span>
              </div>

              <div className="p-3">
                {tabs.map((tab) => (
                  <div
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      marginBottom: 6,
                      borderRadius: 10,
                      cursor: "pointer",
                      fontWeight: 600,
                      background:
                        activeTab === tab.id ? "#667eea" : "transparent",
                      color:
                        activeTab === tab.id ? "#fff" : "#334155",
                      transition: "0.25s",
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{tab.icon}</span>
                    {tab.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="col-lg-9 col-md-8 mt-4">
            {/* Tab Content Header */}
            <div className="card shadow-sm border-0 mb-4" style={{ borderRadius: "15px" }}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h3 style={{
                      color: "#2d3748",
                      fontWeight: "800",
                      marginBottom: "5px"
                    }}>
                      {tabs.find(t => t.id === activeTab)?.label}
                    </h3>
                    <p style={{ color: "#718096", margin: 0 }}>
                      View and manage your {activeTab.toLowerCase()} information
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {/* DASHBOARD TAB */}
              {activeTab === "DESHBOARD" && (
                <>
                  <div className="row g-3 mb-4">
                    {dashboardStats.map((item, i) => (
                      <div className="col-md-6 col-lg-3" key={i}>
                        <div
                          className="card border-0 h-100"
                          style={{
                            borderRadius: "14px",
                            padding: "20px",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                          }}
                        >
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
                                {item.title}
                              </p>
                              <h4 style={{ fontWeight: "800", margin: "6px 0" }}>
                                {item.value}
                              </h4>
                            </div>
                            <div
                              style={{
                                width: 44,
                                height: 44,
                                borderRadius: "12px",
                                backgroundColor: `${item.color}20`,
                                color: item.color,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "18px",
                              }}
                            >
                              {item.icon}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "16px" }}>
                    <div className="card-body">
                      <h5 style={{ fontWeight: "700", marginBottom: "16px" }}>
                        Active Courses
                      </h5>
                      {courses.length > 0 ? (
                        <div className="row g-3">
                          {courses.slice(0, 3).map((course) => (
                            <div className="col-md-6 col-lg-4" key={course._id}>
                              <div
                                className="card border-0 h-100"
                                style={{
                                  borderRadius: "14px",
                                  overflow: "hidden",
                                  cursor: "pointer",
                                  boxShadow: "0 6px 16px rgba(0,0,0,0.07)",
                                }}
                                onClick={() => navigate("/coursedetails")}
                              >
                                <img
                                  src={course.image || "https://via.placeholder.com/300x150"}
                                  alt={course.title}
                                  style={{ height: "140px", width: "100%", objectFit: "cover" }}
                                />
                                <div className="p-3">
                                  <h6 style={{ fontWeight: "700", fontSize: "14px" }}>
                                    {course.title}
                                  </h6>
                                  <p style={{ fontSize: "12px", color: "#6b7280" }}>
                                    {course.instructor || "Instructor"}
                                  </p>
                                  <span style={{ fontSize: "12px", color: "#2563eb" }}>
                                    Continue →
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="alert alert-info" style={{ borderRadius: "10px" }}>
                          No courses enrolled yet.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="card border-0 shadow-sm" style={{ borderRadius: "16px" }}>
                    <div className="card-body">
                      <h5 style={{ fontWeight: "700", marginBottom: "16px" }}>
                        Recent Payments
                      </h5>
                      {payments.length > 0 ? (
                        payments.slice(0, 3).map((payment, i) => (
                          <div
                            key={i}
                            className="d-flex justify-content-between align-items-center mb-3"
                            style={{
                              padding: "12px 16px",
                              borderRadius: "12px",
                              background: "#f8fafc",
                            }}
                          >
                            <div>
                              <p style={{ margin: 0, fontWeight: "600" }}>
                                {payment.transactionId || payment._id?.substring(0, 8)}
                              </p>
                              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                                {new Date(payment.date).toLocaleDateString()} • {payment.method}
                              </span>
                            </div>

                            <div className="text-end">
                              <p style={{ margin: 0, fontWeight: "700" }}>
                                ₹{payment.amount}
                              </p>
                              <span
                                style={{
                                  fontSize: "12px",
                                  color:
                                    payment.status === "Paid"
                                      ? "#16a34a"
                                      : payment.status === "Pending"
                                        ? "#f59e0b"
                                        : "#ef4444",
                                  fontWeight: "600",
                                }}
                              >
                                {payment.status}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="alert alert-info" style={{ borderRadius: "10px" }}>
                          No payment history available.
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* INFO TAB */}
              {activeTab === "INFO" && (
                <>
                  {/* Basic Information Section */}
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("basic")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaUser />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Basic Information
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.basic && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowBasicModal(true);
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.basic ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.basic && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        <div className="row">
                          {[
                            { icon: <FaUser />, label: "Full Name", value: userData?.name || "Not set" },
                            { icon: <FaPhone />, label: "Mobile Number", value: userData?.mobileNumber || "Not set" },
                            { icon: <FaEnvelope />, label: "Email", value: userData?.email || "Not set" },
                            { icon: <FaInfoCircle />, label: "About", value: userData?.about || "Not set" },
                            { icon: <FaUser />, label: "Roll Number", value: userData?.rollNumber || "Not set" },
                            {
                              icon: <FaCalendar />, label: "Date of Joining", value:
                                userData?.dateOfJoining ?
                                  new Date(userData.dateOfJoining).toLocaleDateString() :
                                  "Not set"
                            }
                          ].map((field, index) => (
                            <div className="col-md-6 mb-3" key={index}>
                              <div style={{
                                backgroundColor: "white",
                                borderRadius: "10px",
                                padding: "1rem",
                                border: "1px solid #e2e8f0",
                                height: "100%"
                              }}>
                                <div className="d-flex align-items-start">
                                  <div style={{
                                    width: "36px",
                                    height: "36px",
                                    borderRadius: "8px",
                                    backgroundColor: "#f7fafc",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginRight: "12px",
                                    color: "#667eea",
                                    flexShrink: 0
                                  }}>
                                    {field.icon}
                                  </div>
                                  <div style={{ flex: 1 }}>
                                    <div style={{
                                      fontSize: "0.8rem",
                                      color: "#718096",
                                      marginBottom: "4px",
                                      fontWeight: "600"
                                    }}>
                                      {field.label}
                                    </div>
                                    <div style={{
                                      fontSize: "1rem",
                                      color: "#2d3748",
                                      fontWeight: "700",
                                      wordBreak: "break-word"
                                    }}>
                                      {field.value}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Personal Details Section */}
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("personal")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaUser />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Personal Details
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.personal && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowPersonalModal(true);
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.personal ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.personal && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        <div className="row">
                          {[
                            {
                              icon: <FaCalendar />,
                              label: "Date of Birth",
                              value: userData?.dateOfBirth ?
                                new Date(userData.dateOfBirth).toLocaleDateString() :
                                "Not set"
                            },
                            { icon: <FaVenusMars />, label: "Gender", value: userData?.gender || "Not set" },
                            { icon: <FaFlag />, label: "Nationality", value: userData?.nationality || "Not set" },
                            { icon: <FaTint />, label: "Blood Group", value: userData?.bloodGroup || "Not set" },
                            { icon: <FiFile />, label: "Aadhar Number", value: userData?.aadharNumber || "Not set" },
                            {
                              icon: <FiUpload />,
                              label: "Documents",
                              value: (
                                <div className="d-flex gap-2">
                                  <span style={{
                                    backgroundColor: "#e6fffa",
                                    color: "#234e52",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600",
                                    border: "1px dashed #38b2ac",
                                    cursor: "pointer"
                                  }}>
                                    <FiUpload style={{ marginRight: "6px" }} />
                                    Upload
                                  </span>
                                  <span style={{
                                    backgroundColor: "#feebc8",
                                    color: "#744210",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600",
                                    border: "1px solid #ed8936",
                                    cursor: "pointer"
                                  }}>
                                    <FaSignature style={{ marginRight: "6px" }} />
                                    Sign
                                  </span>
                                </div>
                              )
                            }
                          ].map((field, index) => (
                            <div className="col-md-6 mb-3" key={index}>
                              <div style={{
                                backgroundColor: "white",
                                borderRadius: "10px",
                                padding: "1rem",
                                border: "1px solid #e2e8f0",
                                height: "100%"
                              }}>
                                <div className="d-flex align-items-start">
                                  <div style={{
                                    width: "36px",
                                    height: "36px",
                                    borderRadius: "8px",
                                    backgroundColor: "#f7fafc",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginRight: "12px",
                                    color: "#667eea",
                                    flexShrink: 0
                                  }}>
                                    {field.icon}
                                  </div>
                                  <div style={{ flex: 1 }}>
                                    <div style={{
                                      fontSize: "0.8rem",
                                      color: "#718096",
                                      marginBottom: "4px",
                                      fontWeight: "600"
                                    }}>
                                      {field.label}
                                    </div>
                                    <div style={{
                                      fontSize: "1rem",
                                      color: "#2d3748",
                                      fontWeight: "700",
                                      wordBreak: "break-word"
                                    }}>
                                      {field.value}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Address Details */}
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("address")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaHome />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Address Details
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.address && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowAddressModal(true);
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.address ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.address && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        {userData?.address ? (
                          <div className="row">
                            {[
                              { icon: <FaHome />, label: "Address", value: userData.address },
                              { icon: <FaFlag />, label: "State", value: userData.stateName },
                              { icon: <FaHome />, label: "City", value: userData.cityName },
                              { icon: <FaInfoCircle />, label: "Pincode", value: userData.pincode }
                            ].map((field, index) => (
                              <div className="col-md-6 mb-3" key={index}>
                                <div style={{
                                  backgroundColor: "white",
                                  borderRadius: "10px",
                                  padding: "1rem",
                                  border: "1px solid #e2e8f0",
                                  height: "100%"
                                }}>
                                  <div className="d-flex align-items-start">
                                    <div style={{
                                      width: "36px",
                                      height: "36px",
                                      borderRadius: "8px",
                                      backgroundColor: "#f7fafc",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      marginRight: "12px",
                                      color: "#667eea",
                                      flexShrink: 0
                                    }}>
                                      {field.icon}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                      <div style={{
                                        fontSize: "0.8rem",
                                        color: "#718096",
                                        marginBottom: "4px",
                                        fontWeight: "600"
                                      }}>
                                        {field.label}
                                      </div>
                                      <div style={{
                                        fontSize: "1rem",
                                        color: "#2d3748",
                                        fontWeight: "700",
                                        wordBreak: "break-word"
                                      }}>
                                        {field.value}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="alert alert-info" style={{ borderRadius: "10px" }}>
                            <div className="d-flex align-items-center">
                              <FaInfoCircle className="me-2" />
                              <span>Address information will appear here after being added.</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Educational Details */}
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("education")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaGraduationCap />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Educational Details
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.education && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowEducationModal(true);
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.education ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.education && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        {userData?.collegeName || userData?.schoolName ? (
                          <div className="row">
                            {[
                              { icon: <FaGraduationCap />, label: "College Name", value: userData.collegeName },
                              { icon: <FaFileAlt />, label: "College Marks", value: userData.clzMark },
                              { icon: <FaGraduationCap />, label: "School Name", value: userData.schoolName },
                              { icon: <FaFileAlt />, label: "XII Marks", value: userData.xiiMark },
                              { icon: <FaFileAlt />, label: "X Marks", value: userData.xMark },
                              {
                                icon: <FiUpload />,
                                label: "Documents",
                                value: (
                                  <div className="d-flex gap-2 flex-wrap">
                                    {userData.clzResult && (
                                      <span style={{
                                        backgroundColor: "#e6fffa",
                                        color: "#234e52",
                                        padding: "6px 12px",
                                        borderRadius: "20px",
                                        fontSize: "0.85rem",
                                        fontWeight: "600",
                                        border: "1px solid #38b2ac"
                                      }}>
                                        College Result
                                      </span>
                                    )}
                                    {userData.xiiResult && (
                                      <span style={{
                                        backgroundColor: "#feebc8",
                                        color: "#744210",
                                        padding: "6px 12px",
                                        borderRadius: "20px",
                                        fontSize: "0.85rem",
                                        fontWeight: "600",
                                        border: "1px solid #ed8936"
                                      }}>
                                        XII Result
                                      </span>
                                    )}
                                    {userData.xResult && (
                                      <span style={{
                                        backgroundColor: "#e0f2fe",
                                        color: "#0c4a6e",
                                        padding: "6px 12px",
                                        borderRadius: "20px",
                                        fontSize: "0.85rem",
                                        fontWeight: "600",
                                        border: "1px solid #0284c7"
                                      }}>
                                        X Result
                                      </span>
                                    )}
                                  </div>
                                )
                              }
                            ].filter(field => field.value).map((field, index) => (
                              <div className="col-md-6 mb-3" key={index}>
                                <div style={{
                                  backgroundColor: "white",
                                  borderRadius: "10px",
                                  padding: "1rem",
                                  border: "1px solid #e2e8f0",
                                  height: "100%"
                                }}>
                                  <div className="d-flex align-items-start">
                                    <div style={{
                                      width: "36px",
                                      height: "36px",
                                      borderRadius: "8px",
                                      backgroundColor: "#f7fafc",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      marginRight: "12px",
                                      color: "#667eea",
                                      flexShrink: 0
                                    }}>
                                      {field.icon}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                      <div style={{
                                        fontSize: "0.8rem",
                                        color: "#718096",
                                        marginBottom: "4px",
                                        fontWeight: "600"
                                      }}>
                                        {field.label}
                                      </div>
                                      <div style={{
                                        fontSize: "1rem",
                                        color: "#2d3748",
                                        fontWeight: "700",
                                        wordBreak: "break-word"
                                      }}>
                                        {field.value}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="alert alert-warning" style={{ borderRadius: "10px" }}>
                            <div className="d-flex align-items-center">
                              <FaInfoCircle className="me-2" />
                              <span>Educational qualifications will be displayed here.</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* COURSES TAB */}
              {activeTab === "COURSES" && (
                <div className="row g-3">
                  {courses.length > 0 ? (
                    courses.map((course) => (
                      <div
                        className="col-md-6 col-lg-4"
                        key={course._id}
                        onClick={() => navigate("/coursedetails")}
                      >
                        <div
                          className="card border-0 h-100"
                          style={{
                            borderRadius: "14px",
                            overflow: "hidden",
                            cursor: "pointer",
                            background: "#fff",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.07)",
                            transition: "all 0.25s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-6px)";
                            e.currentTarget.style.boxShadow =
                              "0 14px 30px rgba(0,0,0,0.12)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow =
                              "0 8px 20px rgba(0,0,0,0.07)";
                          }}
                        >
                          <div style={{ height: "140px", overflow: "hidden" }}>
                            <img
                              src={course.image || "https://via.placeholder.com/300x150"}
                              alt={course.title}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </div>

                          <div className="card-body p-3">
                            <h6
                              style={{
                                marginTop: "8px",
                                fontWeight: "700",
                                fontSize: "15px",
                                color: "#111827",
                                lineHeight: "1.3",
                              }}
                            >
                              {course.title}
                            </h6>

                            <p
                              style={{
                                fontSize: "12.5px",
                                color: "#6b7280",
                                marginBottom: "6px",
                              }}
                            >
                              {course.description?.substring(0, 60)}...
                            </p>

                            <p
                              style={{
                                fontSize: "12.5px",
                                color: "#374151",
                                marginBottom: "6px",
                              }}
                            >
                              👨‍🏫 {course.instructor || "Instructor"}
                            </p>

                            <div
                              style={{
                                fontSize: "12.5px",
                                color: "#f59e0b",
                                marginBottom: "8px",
                              }}
                            >
                              ⭐ {course.rating || "4.5"}
                            </div>

                            <div className="d-flex align-items-center justify-content-between">
                              <div>
                                <span
                                  style={{
                                    fontSize: "16px",
                                    fontWeight: "800",
                                    color: "#111827",
                                    marginRight: "6px",
                                  }}
                                >
                                  ₹{course.price}
                                </span>
                              </div>

                              <span
                                style={{
                                  fontSize: "12px",
                                  fontWeight: "600",
                                  color: "#2563eb",
                                }}
                              >
                                View →
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-12">
                      <div className="alert alert-info" style={{ borderRadius: "15px" }}>
                        No courses found. Enroll in courses to see them here.
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ACCESSCODE TAB */}
              {activeTab === "Accesscode" && (
                <div
                  className="card border-0"
                  style={{
                    borderRadius: "16px",
                    padding: "28px",
                    background:
                      "linear-gradient(135deg, #ffffff, #f8fafc)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#1f2937",
                      marginBottom: "18px",
                      lineHeight: "1.6",
                    }}
                  >
                    <strong>Referral Codes</strong> unlock exclusive access to
                    premium courses. Enter your code below to continue.
                  </p>

                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "18px",
                      borderRadius: "12px",
                      display: "flex",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Enter referral code"
                      className="form-control"
                      style={{
                        height: "48px",
                        borderRadius: "10px",
                        border: "1px solid #e5e7eb",
                        fontSize: "14px",
                        boxShadow: "none",
                      }}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "#6366f1")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "#e5e7eb")
                      }
                    />

                    <button
                      style={{
                        height: "48px",
                        padding: "0 26px",
                        borderRadius: "10px",
                        background:
                          "linear-gradient(135deg, #6366f1, #4f46e5)",
                        color: "#fff",
                        border: "none",
                        fontWeight: "600",
                        fontSize: "14px",
                        cursor: "pointer",
                        boxShadow: "0 6px 18px rgba(99,102,241,0.35)",
                        transition: "all 0.25s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-1px)";
                        e.currentTarget.style.boxShadow =
                          "0 10px 22px rgba(99,102,241,0.45)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 18px rgba(99,102,241,0.35)";
                      }}
                    >
                      Apply Code
                    </button>
                  </div>

                  <p
                    style={{
                      fontSize: "12.5px",
                      color: "#6b7280",
                      marginTop: "12px",
                    }}
                  >
                    💡 Referral codes are case-sensitive and valid for a
                    limited time.
                  </p>
                </div>
              )}

              {/* PAYMENT TAB */}
              {activeTab === "PAYMENT" && (
                <div className="card border-0 shadow-sm" style={{ borderRadius: "15px" }}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 style={{ color: "#2d3748", fontWeight: "700", margin: 0 }}>
                        Payment History
                      </h5>
                      <div style={{
                        backgroundColor: "#667eea",
                        color: "white",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer"
                      }}>
                        Total Paid: ₹{payments
                          .filter(p => p.status === "Paid")
                          .reduce((sum, p) => sum + parseFloat(p.amount || 0), 0)
                          .toLocaleString('en-IN')}
                      </div>
                    </div>

                    {payments.length > 0 ? (
                      <div className="table-responsive">
                        <table className="table" style={{ margin: 0 }}>
                          <thead>
                            <tr>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Transaction ID</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Amount</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Date</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Method</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {payments.map((payment, index) => (
                              <tr key={index}>
                                <td style={{ color: "#2d3748", fontWeight: "500", border: "none" }}>
                                  {payment.transactionId || payment._id?.substring(0, 8)}
                                </td>
                                <td style={{ color: "#2d3748", fontWeight: "700", border: "none" }}>
                                  ₹{payment.amount}
                                </td>
                                <td style={{ color: "#718096", border: "none" }}>{new Date(payment.date).toLocaleDateString()}</td>
                                <td style={{ color: "#718096", border: "none" }}>{payment.method}</td>
                                <td style={{ border: "none" }}>
                                  <span style={{
                                    backgroundColor:
                                      payment.status === "Paid" ? "#c6f6d5" :
                                        payment.status === "Pending" ? "#feebc8" : "#fed7d7",
                                    color:
                                      payment.status === "Paid" ? "#22543d" :
                                        payment.status === "Pending" ? "#744210" : "#742a2a",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600"
                                  }}>
                                    {payment.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="alert alert-info" style={{ borderRadius: "10px" }}>
                        No payment history available.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* PURCHASE TAB */}
              {activeTab === "PURCHASE" && (
                <div className="card border-0 shadow-sm" style={{ borderRadius: "15px" }}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 style={{ color: "#2d3748", fontWeight: "700", margin: 0 }}>
                        Purchase History
                      </h5>
                      <div style={{
                        backgroundColor: "#48bb78",
                        color: "white",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer"
                      }}>
                        Total Spent: ₹{purchases
                          .filter(p => p.status === "Completed" || p.status === "Delivered")
                          .reduce((sum, p) => sum + parseFloat(p.amount?.replace('₹', '').replace(',', '') || 0), 0)
                          .toLocaleString('en-IN')}
                      </div>
                    </div>

                    {purchases.length > 0 ? (
                      <div className="table-responsive">
                        <table className="table" style={{ margin: 0 }}>
                          <thead>
                            <tr>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Order ID</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Item</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Type</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Date</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Amount</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Status</th>
                              <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {purchases.map((purchase, index) => (
                              <tr key={index}>
                                <td style={{ color: "#2d3748", fontWeight: "500", border: "none" }}>
                                  {purchase.orderId || purchase._id?.substring(0, 8)}
                                </td>
                                <td style={{ color: "#2d3748", fontWeight: "600", border: "none" }}>
                                  {purchase.item}
                                </td>
                                <td style={{ border: "none" }}>
                                  <span style={{
                                    backgroundColor:
                                      purchase.type === "Course" ? "#c6f6d5" :
                                        purchase.type === "Material" ? "#feebc8" :
                                          purchase.type === "Subscription" ? "#e6fffa" : "#f0f4ff",
                                    color:
                                      purchase.type === "Course" ? "#22543d" :
                                        purchase.type === "Material" ? "#744210" :
                                          purchase.type === "Subscription" ? "#234e52" : "#3c366b",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600"
                                  }}>
                                    {purchase.type}
                                  </span>
                                </td>
                                <td style={{ color: "#718096", border: "none" }}>{new Date(purchase.date).toLocaleDateString()}</td>
                                <td style={{ color: "#2d3748", fontWeight: "700", border: "none" }}>
                                  ₹{purchase.amount}
                                </td>
                                <td style={{ border: "none" }}>
                                  <span style={{
                                    backgroundColor:
                                      purchase.status === "Completed" || purchase.status === "Delivered" ? "#c6f6d5" :
                                        purchase.status === "Shipped" || purchase.status === "Active" ? "#feebc8" : "#fed7d7",
                                    color:
                                      purchase.status === "Completed" || purchase.status === "Delivered" ? "#22543d" :
                                        purchase.status === "Shipped" || purchase.status === "Active" ? "#744210" : "#742a2a",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600"
                                  }}>
                                    {purchase.status}
                                  </span>
                                </td>
                                <td style={{ border: "none" }}>
                                  <button style={{
                                    backgroundColor: "#667eea",
                                    color: "white",
                                    border: "none",
                                    padding: "6px 12px",
                                    borderRadius: "6px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600",
                                    cursor: "pointer"
                                  }}>
                                    View Details
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="alert alert-info" style={{ borderRadius: "10px" }}>
                        No purchase history available.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}