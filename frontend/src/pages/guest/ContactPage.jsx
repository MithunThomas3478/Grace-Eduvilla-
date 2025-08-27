import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import HeroSection from '../../components/guest/HeroSection';

const ContactPage = () => {
    const { openDemoModal } = useOutletContext();

    const [openFAQ, setOpenFAQ] = useState(null);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', subject: '', message: ''
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Form submitted! We will get back to you soon.');
        console.log(formData);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const toggleFAQ = (index) => {
        setOpenFAQ(openFAQ === index ? null : index);
    };

    return (
        <div className="contact-page">
            <HeroSection 
                title="Contact Grace Eduvilla"
                subtitle="We're here to help you start your learning journey. Reach out anytime!"
                buttonText="Book Free Demo"
                openModal={openDemoModal}
                customClassName="contact-page-hero"
                showVideo={true}
            />

            <section className="contacts">
                <h2>Get in Touch</h2>
                <div className="contacts-container">
                    <form className="contacts-form" onSubmit={handleSubmit}>
                        <div className="forms-group">
                            <label htmlFor="name">Full Name</label>
                            <input type="text" id="name" required placeholder="Enter your name" value={formData.name} onChange={handleChange} />
                        </div>
                        <div className="forms-group">
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" required placeholder="Enter your email" value={formData.email} onChange={handleChange} />
                        </div>
                        <div className="forms-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input type="tel" id="phone" placeholder="Enter your phone number (optional)" value={formData.phone} onChange={handleChange} />
                        </div>
                        <div className="forms-group">
                            <label htmlFor="subject">Subject</label>
                            <input type="text" id="subject" placeholder="What’s this about?" value={formData.subject} onChange={handleChange} />
                        </div>
                        <div className="forms-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows="6" required placeholder="Write your message here..." value={formData.message} onChange={handleChange}></textarea>
                        </div>
                        <button type="submit" className="cta-button">Send Message</button>
                    </form>

                    <div className="contacts-details-card">
                        <h3>Our Contact Details</h3>
                        <ul className="contacts-details-list">
                            <li className="contacts-details-item"><i className="fas fa-map-marker-alt"></i><span>Ernakulam, Maradu, Kerala, India</span></li>
                            <li className="contacts-details-item"><i className="fas fa-phone"></i><a href="tel:+917736921608">+91 7736921608</a></li>
                            <li className="contacts-details-item"><i className="fas fa-envelope"></i><a href="mailto:graceeduvilla@gmail.com">graceeduvilla@gmail.com</a></li>
                            <li className="contacts-details-item"><i className="fab fa-whatsapp"></i><a href="https://wa.me/917736921608" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
                            <li className="contacts-details-item"><i className="fas fa-clock"></i><span>Monday - Sunday : 9:00 AM - 9:00 PM</span></li>
                        </ul>
                        <div className="social-links-contact">
                            <a href="#!" title="Facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="#!" title="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="#!" title="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                            <a href="#!" title="YouTube"><i className="fab fa-youtube"></i></a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="map-section">
                <h2>Find Us Here</h2>
                <div className="map-container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.814338299521!2d76.3258036748956!3d9.948281190159424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0873e3b7911c75%3A0x1d4184a86b40232e!2sMaradu%2C%20Kochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1672233210987!5m2!1sen!2sin" width="100%" height="450" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </section>

            <section className="faq">
                <h2>Frequently Asked Questions</h2>
                <div className="faq-container">
                    <div className={`faq-item ${openFAQ === 1 ? 'active' : ''}`}>
                        <div className="faq-question" onClick={() => toggleFAQ(1)}>
                            <span>How quickly can I expect a response?</span>
                            <i className="fas fa-chevron-down faq-icon"></i>
                        </div>
                        <div className="faq-answer" style={{ maxHeight: openFAQ === 1 ? '200px' : '0', padding: openFAQ === 1 ? '0 2rem 2rem' : '0 2rem' }}>
                            <p>We typically respond to all inquiries within 2-4 hours during our business hours. For WhatsApp messages, you can expect an immediate response during active hours (9 AM - 9 PM IST).</p>
                        </div>
                    </div>
                    <div className={`faq-item ${openFAQ === 2 ? 'active' : ''}`}>
                        <div className="faq-question" onClick={() => toggleFAQ(2)}>
                            <span>Do you provide support in different time zones?</span>
                            <i className="fas fa-chevron-down faq-icon"></i>
                        </div>
                        <div className="faq-answer" style={{ maxHeight: openFAQ === 2 ? '200px' : '0', padding: openFAQ === 2 ? '0 2rem 2rem' : '0 2rem' }}>
                            <p>Yes! We work with students globally and can accommodate different time zones. Our tutors are available for classes and support across various international time zones.</p>
                        </div>
                    </div>
                    <div className={`faq-item ${openFAQ === 3 ? 'active' : ''}`}>
                        <div className="faq-question" onClick={() => toggleFAQ(3)}>
                            <span>Is there a cost for the initial consultation?</span>
                            <i className="fas fa-chevron-down faq-icon"></i>
                        </div>
                        <div className="faq-answer" style={{ maxHeight: openFAQ === 3 ? '200px' : '0', padding: openFAQ === 3 ? '0 2rem 2rem' : '0 2rem' }}>
                            <p>No, our initial consultation and demo sessions are completely free! This allows you to experience our teaching methodology and determine if Grace Eduvilla is the right fit for you.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;