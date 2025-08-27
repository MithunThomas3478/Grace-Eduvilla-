import React, { useState } from 'react';

const ContactSection = () => {
    // ഫോമിലെ ഓരോ ഫീൽഡും കൈകാര്യം ചെയ്യാൻ useState ഉപയോഗിക്കുന്നു
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        country: '',
        message: ''
    });

    // ഇൻപുട്ടിൽ മാറ്റങ്ങൾ വരുമ്പോൾ state അപ്ഡേറ്റ് ചെയ്യുന്നു
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [id]: value
        }));
    };

    // ഫോം സബ്മിറ്റ് ചെയ്യുമ്പോൾ
    const handleSubmit = (e) => {
        e.preventDefault(); // പേജ് റീലോഡ് ആകുന്നത് തടയുന്നു
        // TODO: API ഉപയോഗിച്ച് ഈ ഡാറ്റ അയക്കാനുള്ള ലോജിക് ഇവിടെ ചേർക്കാം
        alert(`Thank you for your message, ${formData.name}!`);
        console.log(formData);
        // ഫോം റീസെറ്റ് ചെയ്യാം
        setFormData({ name: '', email: '', phone: '', country: 'India', message: '' });
    };

    return (
        <section className="contact" id="contact">
            <h2>Contact Us</h2>
            <div className="contact-container">
                <div className="contact-info">
                    <h3>Contact via WhatsApp</h3>
                    <p>Reach out to us directly on WhatsApp for quick responses!</p>
                    <a href="https://wa.me/917736921608" target="_blank" rel="noopener noreferrer" className="whatsapp-icon">
                        <i className="fab fa-whatsapp"></i>
                        <span>Chat on WhatsApp</span>
                    </a>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" name="name" placeholder="Enter your full name" required value={formData.name} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" name="email" placeholder="Enter your email" required value={formData.email} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" required value={formData.phone} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="country">Country</label>
                        <select id="country" name="country" required value={formData.country} onChange={handleChange}>
                            <option value="" disabled>Select your country</option>
                            <option value="India">India</option>
                            <option value="USA">USA</option>
                            <option value="UK">UK</option>
                            <option value="Canada">Canada</option>
                            <option value="Australia">Australia</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="5" placeholder="Write your message here" required value={formData.message} onChange={handleChange}></textarea>
                    </div>
                    <button type="submit" className="cta-button">Send Message</button>
                </form>
            </div>
        </section>
    );
};

export default ContactSection;