import React from 'react';

// ❗ ഈ ചിത്രം src/assets/images/ ഫോൾഡറിൽ ഉണ്ടെന്ന് ഉറപ്പുവരുത്തുക
import aboutImage from '../../assets/images/grace about logo landscape.png';

const AboutSection = () => {
  return (
    <section className="about" id="about">
      <h2>About Grace Eduvilla</h2>
      <div className="about-content">
        <div className="about-text">
          <p>Grace Eduvilla is a premier online learning platform dedicated to transforming education. Established in 2022, we offer a wide range of courses designed to empower students and professionals alike.</p>
          <p>Our mission is to provide high-quality, accessible education led by expert instructors. We believe in fostering a community where learning thrives and ambitions are realized.</p>
        </div>
        <div className="about-image" style={{ backgroundImage: `url(${aboutImage})` }}></div>
      </div>
    </section>
  );
};

export default AboutSection;