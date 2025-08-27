import React from 'react';
import heroVideo from '../../assets/videos/Video_Generation_for_Online_Classes.mp4'; 

const HeroSection = ({ title, subtitle, buttonText, openModal, customClassName, showVideo }) => {
  
  return (
    <section className={`hero ${customClassName}`} id="home">
      
      {/* showVideo എന്ന പ്രോപ്പർട്ടി true ആണെങ്കിൽ വീഡിയോ കാണിക്കുക */}
      {showVideo && (
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="hero-video-bg"
        >
          <source src={heroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* ഉള്ളടക്കം എല്ലാ പേജിലും കാണിക്കും */}
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {buttonText && (
            <button onClick={openModal} className="demo-btn">{buttonText}</button>
        )}
      </div>

    </section>
  );
};

export default HeroSection;