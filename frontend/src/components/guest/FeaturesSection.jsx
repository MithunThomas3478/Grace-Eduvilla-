import React from 'react';

const FeaturesSection = () => {
    return (
        <section className="features" id="features">
            <h2>Why Choose Us?</h2>
            <div className="feature-grid">
                <div className="feature-item">
                    <i className="fas fa-user"></i>
                    <h3>Individual Classes</h3>
                    <p>Personalized one-on-one sessions tailored to your learning pace and needs.</p>
                </div>
                <div className="feature-item">
                    <i className="fas fa-video"></i>
                    <h3>Recorded Classes</h3>
                    <p>Access recorded sessions anytime to review lessons at your own pace.</p>
                </div>
                <div className="feature-item">
                    <i className="fas fa-clock"></i>
                    <h3>Flexible Timing</h3>
                    <p>Schedule classes at your convenience with our adaptable timings.</p>
                </div>
                <div className="feature-item">
                    <i className="fas fa-chalkboard-teacher"></i>
                    <h3>Expert Tutors</h3>
                    <p>Learn from qualified and experienced educators dedicated to your success.</p>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;