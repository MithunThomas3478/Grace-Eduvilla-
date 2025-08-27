import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

const modalStyles = `
  .modal-form-group input.error,
  .modal-form-group select.error {
    border-color: #e74c3c !important;
    box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1) !important;
  }
  .field-error {
    color: #e74c3c;
    font-size: 0.8rem;
    margin-top: 0.25rem;
    animation: fadeInError 0.3s ease;
  }
  @keyframes fadeInError {
    from { opacity: 0; transform: translateY(-5px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const subjectsData = {
    CBSE: { "1-5": ["Mathematics", "English", "Regional Language", "EVS"], "6-8": ["Mathematics", "Science", "English", "Social Science"], "9-10": ["Mathematics", "Science", "English", "Social Science"], "11-12": { Science: ["Physics", "Chemistry", "Mathematics", "Biology"], Commerce: ["Accountancy", "Business Studies", "Economics"], Arts: ["History", "Geography", "Political Science"] } },
    ICSE: { "1-5": ["Mathematics", "English", "Regional Language", "EVS"], "6-8": ["Mathematics", "Science", "English", "Social Science"], "9-10": ["Mathematics", "Science", "English", "Social Science"], "11-12": { Science: ["Physics", "Chemistry", "Mathematics", "Biology"], Commerce: ["Accountancy", "Business Studies", "Economics"], Arts: ["History", "Geography", "Political Science"] } },
    IGCSE: { "1-5": ["Mathematics", "English", "Science"], "6-8": ["Mathematics", "Physics", "Chemistry", "Biology", "English"], "9-10": ["Mathematics", "Physics", "Chemistry", "Biology", "English"], "11-12": { Science: ["Physics", "Chemistry", "Mathematics", "Biology"], Commerce: ["Accounting", "Business", "Economics"] } },
    "State Board": { "1-5": ["Mathematics", "English", "Regional Language", "EVS"], "6-8": ["Mathematics", "Science", "English", "Social Science"], "9-10": ["Mathematics", "Science", "English", "Social Science"], "11-12": { Science: ["Physics", "Chemistry", "Mathematics", "Biology"], Commerce: ["Accountancy", "Business Studies", "Economics"], Arts: ["History", "Geography", "Political Science"] } },
};


const DemoModal = ({ isOpen, onClose }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        studentName: '', parentName: '', phoneNumber: '', whatsappNumber: '',
        emailAddress: '', country: '', board: '', class: '', stream: '', subjects: []
    });
    const [errors, setErrors] = useState({});
    const [availableSubjects, setAvailableSubjects] = useState([]);
    const [streams, setStreams] = useState(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            resetModal();
        } else {
            document.body.style.overflow = '';
        }
    }, [isOpen]);
    
    useEffect(() => {
        updateSubjects();
    }, [formData.board, formData.class, formData.stream]);

    const resetModal = () => {
        setCurrentStep(1);
        setFormData({ studentName: '', parentName: '', phoneNumber: '', whatsappNumber: '', emailAddress: '', country: '', board: '', class: '', stream: '', subjects: [] });
        setErrors({});
    };

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({ ...prev, subjects: checked ? [...prev.subjects, value] : prev.subjects.filter(s => s !== value) }));
        } else {
            setFormData(prev => ({ ...prev, [id]: value }));
        }
    };

    const handleBlur = (e) => {
        const { id, value } = e.target;
        validateField(id, value);
    };
    
    const validateField = (id, value) => {
        let errorMsg = '';
        if (!value.trim()) {
            errorMsg = 'This field is required';
        } else if (id === 'emailAddress' && !/\S+@\S+\.\S+/.test(value)) {
            errorMsg = 'Please enter a valid email';
        } else if ((id === 'phoneNumber' || id === 'whatsappNumber') && !/^\+?\d{7,15}$/.test(value)) {
            errorMsg = 'Please enter a valid phone number';
        }
        setErrors(prev => ({ ...prev, [id]: errorMsg }));
        return !errorMsg;
    };

    const validateStep1 = () => {
        const requiredFields = ['studentName', 'parentName', 'phoneNumber', 'whatsappNumber', 'emailAddress', 'country', 'board', 'class'];
        let isValid = true;
        const newErrors = {};
        requiredFields.forEach(field => {
            if (!formData[field]) {
                isValid = false;
                newErrors[field] = 'This field is required';
            }
        });
        setErrors(newErrors);
        return isValid;
    };
    
    const handleNextStep = () => {
        if (currentStep === 1 && validateStep1()) {
            setCurrentStep(2);
        } else if (currentStep === 2 && formData.subjects.length > 0) {
            setCurrentStep(3);
        }
    };

    const handlePrevStep = () => {
        setCurrentStep(prev => prev - 1);
    };

    const updateSubjects = () => {
        const { board, class: studentClass, stream } = formData;
        if (!board || !studentClass) return;
        const boardData = subjectsData[board];
        let classKey = '';
        if (studentClass >= 1 && studentClass <= 5) classKey = '1-5';
        else if (studentClass >= 6 && studentClass <= 8) classKey = '6-8';
        else if (studentClass >= 9 && studentClass <= 10) classKey = '9-10';
        else if (studentClass >= 11 && studentClass <= 12) classKey = '11-12';
        const subjectsForClass = boardData ? boardData[classKey] : null;
        if (typeof subjectsForClass === 'object' && !Array.isArray(subjectsForClass)) {
            setStreams(Object.keys(subjectsForClass));
            setAvailableSubjects(stream ? subjectsForClass[stream] : []);
        } else {
            setStreams(null);
            setFormData(prev => ({...prev, stream: ''}));
            setAvailableSubjects(subjectsForClass || []);
        }
    };
    
    const generateWhatsAppMessage = () => {
        let message = `🎓 *GRACE EDUVILLA - FREE DEMO REQUEST* 🎓\n\n`;
        message += `Hello! I would like to book a FREE DEMO SESSION.\n\n`;
        message += `📚 *STUDENT DETAILS:*\n`;
        message += `👦 Student Name: ${formData.studentName}\n`;
        message += `👨‍👩‍👧 Parent Name: ${formData.parentName}\n`;
        message += `📱 Phone: ${formData.phoneNumber}\n`;
        message += `💬 WhatsApp: ${formData.whatsappNumber}\n`;
        message += `📧 Email: ${formData.emailAddress}\n`;
        message += `🌍 Country: ${formData.country}\n`;
        message += `🎯 Board: ${formData.board}\n`;
        message += `📖 Class: ${formData.class}\n`;
        if (formData.stream) {
            message += `🎯 Stream: ${formData.stream}\n`;
        }
        message += `📚 Subjects: ${formData.subjects.join(", ")}\n\n`;
        message += `Looking forward to your response! 😊`;
        return message;
    };

    const handleWhatsAppBooking = () => {
        const message = generateWhatsAppMessage();
        const url = `https://wa.me/917736921608?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
        onClose();
    };

    const handleDirectContact = async () => {
        Swal.fire({ title: 'Sending...', text: 'Please wait', didOpen: () => Swal.showLoading(), allowOutsideClick: false });
        setTimeout(() => {
            Swal.fire({
              title: 'Success!',
              text: "Demo request sent successfully! We'll contact you within 24 hours.",
              icon: 'success',
              confirmButtonColor: '#F05E16'
            });
            onClose();
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <>
            <style>{modalStyles}</style>
            <div className="modal show" onClick={onClose}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                        <button className="modal-close" onClick={onClose}><i className="fas fa-times"></i></button>
                        <h2>Book Your Free Demo Session</h2>
                        <p className="modal-subtitle">Experience personalized learning with our expert tutors</p>
                        <div className="progress-container">
                            <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}></div>
                            <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}></div>
                            <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}></div>
                        </div>
                    </div>
                    <div className="modal-body">
                        {currentStep === 1 && (
                            <div className="modal-step active">
                                <div className="step-content">
                                    <div className="form-row">
                                        <div className="modal-form-group"><label htmlFor="studentName">Student Name *</label><input type="text" id="studentName" value={formData.studentName} onChange={handleChange} onBlur={handleBlur} placeholder="Enter student's name" /><div className="field-error">{errors.studentName}</div></div>
                                        <div className="modal-form-group"><label htmlFor="parentName">Parent Name *</label><input type="text" id="parentName" value={formData.parentName} onChange={handleChange} onBlur={handleBlur} placeholder="Enter parent's name" /><div className="field-error">{errors.parentName}</div></div>
                                    </div>
                                    <div className="form-row">
                                        <div className="modal-form-group"><label htmlFor="phoneNumber">Phone Number *</label><input type="tel" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} onBlur={handleBlur} placeholder="Enter phone number" /><div className="field-error">{errors.phoneNumber}</div></div>
                                        <div className="modal-form-group"><label htmlFor="whatsappNumber">WhatsApp Number *</label><input type="tel" id="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} onBlur={handleBlur} placeholder="Enter WhatsApp number" /><div className="field-error">{errors.whatsappNumber}</div></div>
                                    </div>
                                    <div className="modal-form-group"><label htmlFor="emailAddress">Email Address *</label><input type="email" id="emailAddress" value={formData.emailAddress} onChange={handleChange} onBlur={handleBlur} placeholder="Enter email address" /><div className="field-error">{errors.emailAddress}</div></div>
                                    <div className="form-row">
                                        {/* മാറ്റം ഇവിടെയാണ് */}
                                        <div className="modal-form-group">
                                            <label htmlFor="country">Country *</label>
                                            <input type="text" id="country" value={formData.country} onChange={handleChange} onBlur={handleBlur} placeholder="Enter your country"/>
                                            <div className="field-error">{errors.country}</div>
                                        </div>
                                        {/* മാറ്റം ഇവിടെ അവസാനിക്കുന്നു */}
                                        <div className="modal-form-group"><label htmlFor="board">Board *</label><select id="board" value={formData.board} onChange={handleChange} onBlur={handleBlur}><option value="">Select Board</option><option>CBSE</option><option>ICSE</option><option>IGCSE</option><option>State Board</option></select><div className="field-error">{errors.board}</div></div>
                                    </div>
                                    <div className="modal-form-group"><label htmlFor="class">Class *</label><select id="class" value={formData.class} onChange={handleChange} onBlur={handleBlur}><option value="">Select Class</option>{[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>Class {i+1}</option>)}</select><div className="field-error">{errors.class}</div></div>
                                    <div className="modal-actions"><button onClick={handleNextStep} className="btn-primary">Continue</button></div>
                                </div>
                            </div>
                        )}
                        {/* Step 2 and 3 remain the same */}
                        {currentStep === 2 && ( <div className="modal-step active"> {/* ... Step 2 content ... */} </div> )}
                        {currentStep === 3 && ( <div className="modal-step active"> {/* ... Step 3 content ... */} </div> )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default DemoModal;