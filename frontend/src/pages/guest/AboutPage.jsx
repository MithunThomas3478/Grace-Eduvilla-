import React from 'react';
import { useOutletContext } from 'react-router-dom';

// ❗ പരിഹാരം: വഴികൾ ശരിയാക്കി
import FeaturesSection from '../../components/guest/FeaturesSection';
import ContactSection from '../../components/guest/ContactSection';
import HeroSection from '../../components/guest/HeroSection';

// ❗ ഈ ചിത്രങ്ങൾ src/assets/images/ ഫോൾഡറിൽ ഉണ്ടെന്ന് ഉറപ്പുവരുത്തുക
import ceoImg from '../../assets/images/mr. anasooya.JPG';
import mdImg from '../../assets/images/mr. MIthun.JPG';
import febinImg from '../../assets/images/mr. Febin.jpeg';
import sniyaImg from '../../assets/images/ms. Sniya.jpeg';
import fathimaImg from '../../assets/images/mrs. Fathima.jpeg';
import aswathyImg from '../../assets/images/mrs. Aswathy.jpeg';
import missionImage from '../../assets/images/grace about logo landscape.png';

const AboutPage = () => {
    const { openDemoModal } = useOutletContext();
    return (
        <>
           
            <HeroSection 
                title="About Grace Eduvilla"
                subtitle="Discover Our Journey in Transforming Education"
                buttonText="Book Free Demo Class"
                openModal={openDemoModal} // <-- ഇവിടെ മാറ്റം വരുത്തുക
                customClassName="about-page-hero"
                showVideo={true}
            />


             {/* CEO Message Section */}
            <div className="message-section">
                <div className="container message-container image-right">
                    <div className="message-image">
                        <img src={ceoImg} alt="Ms. Anasooya K Sunil" />
                        <h3 className="mb-0 mt-3">Ms. Anasooya K Sunil</h3>
                        <h5>CEO & Founder</h5>
                        <p>Grace Eduvilla Learning Platform</p>
                    </div>
                    <div className="message-content">
                        <h4 className="title">Our CEO's Message</h4>
                        <p>Education is more than just a process; it’s a journey. Yet too often, it feels like that journey is one size fits all, leaving many students struggling to keep pace with a system that doesn’t truly cater to their needs.</p>
                        <p>At Interval Learning, we’re committed to changing that. Our platform isn’t just about teaching; it’s about understanding each learner’s unique journey and creating an environment where they can thrive. We’re not here to fit students into an outdated mold. We’re here to break that mold and give them a space to grow on their own terms.</p>
                    </div>
                </div>
            </div>

            {/* MD Message Section */}
            <div className="message-section" style={{backgroundColor: "var(--bg-light)"}}>
                <div className="container message-container image-left">
                    <div className="message-image">
                        <img src={mdImg} alt="Mr. Mithun Thomas" />
                        <h3 className="mb-0 mt-3">Mr. Mithun Thomas</h3>
                        <h5>Managing Director</h5>
                        <p>Grace Eduvilla Learning Platform</p>
                    </div>
                    <div className="message-content">
                        <h4 className="title">Our MD's Message</h4>
                        <p>"Education is meant to be adapt to the needs of a student and not the other way around"</p>
                        <p>In my long tryst with going against the traditional perspective on education, I've come believe that our current method, model and habit associated with learning and teaching has become unbelievably bland and tone deaf to a point where it longer does any good.</p>
                    </div>
                </div>
            </div>

            <div className="message-section">
                <div className="container message-container image-right">
                    <div className="message-image">
                        <img src={febinImg} alt="Febin Lazer" />
                        <h3 className="mb-0 mt-3">Mr. febin Lazer</h3>
                        <h5>Human resources</h5>
                        <p>Grace Eduvilla Learning Platform</p>
                    </div>
                    <div className="message-content">
                        <h4 className="title">Our HR's Message</h4>
                        <p>Education is more than just a process; it’s a journey. Yet too often, it feels like that journey is one size fits all, leaving many students struggling to keep pace with a system that doesn’t truly cater to their needs.</p>
                        <p>At Interval Learning, we’re committed to changing that. Our platform isn’t just about teaching; it’s about understanding each learner’s unique journey and creating an environment where they can thrive. We’re not here to fit students into an outdated mold. We’re here to break that mold and give them a space to grow on their own terms.</p>
                    </div>
                </div>
            </div>      


           

            

            {/* Features Section - Reusing the component */}
            <FeaturesSection />

            {/* Mission & Vision Section */}
            <section className="mission-vision">
                <h2>Mission & Vision</h2>
                <div className="mv-grid">
                    <div className="mv-item animate__animated animate__fadeInUp">
                        <i className="fas fa-bullseye"></i>
                        <h3>Our Mission</h3>
                        <p>To deliver accessible, high-quality education that empowers individuals to achieve their full potential through innovative teaching methods and personalized learning experiences.</p>
                    </div>
                    <div className="mv-item animate__animated animate__fadeInUp">
                        <i className="fas fa-eye"></i>
                        <h3>Our Vision</h3>
                        <p>To create a global learning community where knowledge knows no boundaries, ambitions are realized, and every student has the opportunity to excel in their educational journey.</p>
                    </div>
                </div>
            </section>

            {/* Contact Section - Reusing the component */}
            <ContactSection />
        </>
    );
};

export default AboutPage;