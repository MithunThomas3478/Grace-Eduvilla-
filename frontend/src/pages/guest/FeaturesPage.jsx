import React from 'react';
import { useOutletContext } from 'react-router-dom';

// Component Imports
import ProgramsSection from '../../components/guest/ProgramsSection';
import ContactSection from '../../components/guest/ContactSection';
import HeroSection from '../../components/guest/HeroSection';
import highlightImage from '../../assets/images/student.png';

const FeaturesPage = () => {
    // GuestLayout-ൽ നിന്ന് context വഴി ശരിയായ ഫംഗ്ഷൻ സ്വീകരിക്കുന്നു
    const { openDemoModal } = useOutletContext();
    
    // ഫീച്ചറുകളുടെ വിശദാംശങ്ങൾ കാണിക്കാനുള്ള ഫംഗ്ഷൻ
    const showFeatureDetails = (feature) => {
        alert(`Details for "${feature}" will be shown here.`);
    };

    return (
        <>
            <HeroSection 
                title="Our Amazing Features"
                subtitle="Discover what makes Grace Eduvilla the perfect choice for your learning journey"
                buttonText="Book Free Demo Class"
                openModal={openDemoModal} // <-- ശരിയായ ഫംഗ്ഷൻ ഇവിടെ നൽകി
                customClassName="features-page-hero"
                showVideo={true}
            />

            <section className="detailed-features" id="features">
                <h2>Our Core Features</h2>
                <div className="feature-details-grid">
                    <div className="feature-detail-card">
    <i className="fas fa-graduation-cap"></i>
    <h3>Expert Tutors</h3>
    <p>Learn from the best. Our tutors are subject-matter experts, rigorously vetted for their teaching ability and academic excellence.</p>
    <button className="learn-more-btn" onClick={() => showFeatureDetails('experts')}>Learn More</button>
</div>
                    <div className="feature-detail-card">
                        <i className="fas fa-user"></i>
                        <h3>Individual Classes</h3>
                        <p>Experience personalized learning with one-on-one sessions tailored to your unique pace and goals.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('individual')}>Learn More</button>
                    </div>
                    
                    <div className="feature-detail-card">
                        <i className="fas fa-question-circle"></i>
                        <h3>Weekly Quizzes</h3>
                        <p>Test your knowledge with engaging weekly quizzes crafted to reinforce learning and track progress.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('quizzes')}>Learn More</button>
                    </div>
                    <div className="feature-detail-card">
                        <i className="fas fa-sync-alt"></i>
                        <h3>Weekly Revisions</h3>
                        <p>Stay on top of your studies with regular revision sessions designed to reinforce key concepts.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('revisions')}>Learn More</button>
                    </div>
                    <div className="feature-detail-card">
                        <i className="fas fa-video"></i>
                        <h3>Recorded Classes</h3>
                        <p>Access recorded sessions anytime, anywhere, allowing you to revisit lessons at your convenience.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('recorded')}>Learn More</button>
                    </div>
                    <div className="feature-detail-card">
                        <i className="fas fa-book"></i>
                        <h3>Study Materials</h3>
                        <p>Get comprehensive, well-structured study resources curated by experts to support your learning.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('materials')}>Learn More</button>
                    </div>
                    <div className="feature-detail-card">
                        <i className="fas fa-clock"></i>
                        <h3>Flexible Timing</h3>
                        <p>Schedule classes that fit your lifestyle with our flexible timing options.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('timing')}>Learn More</button>
                    </div>
                    <div className="feature-detail-card">
                        <i className="fas fa-user-tie"></i>
                        <h3>Personality Development</h3>
                        <p>Boost your confidence, communication, and leadership skills with specialized classes.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('personality')}>Learn More</button>
                    </div>
                    <div className="feature-detail-card">
                        <i className="fas fa-briefcase"></i>
                        <h3>Career Guidance</h3>
                        <p>Receive expert advice to navigate your career path, set achievable goals, and unlock opportunities.</p>
                        <button className="learn-more-btn" onClick={() => showFeatureDetails('career')}>Learn More</button>
                    </div>
                </div>
            </section>

            <section className="feature-highlights">
                <div className="highlight-container">
                    <div className="highlight-text">
                        <h2>Why Our Features Stand Out</h2>
                        <p>At Grace Eduvilla, we combine cutting-edge technology with expert instruction to deliver an unparalleled learning experience. Whether you're looking for flexibility, personalized attention, or career-focused guidance, our features are designed to meet your needs and exceed your expectations.</p>
                        <p>Our commitment to quality education ensures that every student can thrive, no matter their starting point.</p>
                    </div>
                    <div className="highlight-image" style={{ backgroundImage: `url(${highlightImage})` }}></div>
                </div>
            </section>
            
            <ProgramsSection />

            <section className="cta-section">
                <h2>Ready to Start Learning?</h2>
                <p>Join thousands of students who have transformed their futures with Grace Eduvilla.</p>
                <button className="cta-button" onClick={openDemoModal}>Get Started Now</button> {/* <-- ശരിയായ ഫംഗ്ഷൻ ഇവിടെയും നൽകി */}
            </section>

            <ContactSection />
        </>
    );
};

export default FeaturesPage;