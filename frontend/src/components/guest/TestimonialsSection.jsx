import React, { useState, useEffect } from 'react';

const TestimonialsSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 2; // ആകെ സ്ലൈഡുകളുടെ എണ്ണം

    useEffect(() => {
        const sliderInterval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % totalSlides);
        }, 5000);

        return () => clearInterval(sliderInterval);
    }, [totalSlides]);

    const handleDotClick = (index) => {
        setCurrentSlide(index);
    };

    return (
        <section className="testimonials" id="testimonials">
            <h2>What Our Students Say</h2>
            <div className="testimonial-slider">
                <div 
                    className="testimonial-track" 
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    <div className="testimonial-card">
                        <div className="testimonial-img"></div>
                        <p>"Grace Eduvilla transformed my learning experience with their amazing individual classes."</p>
                        <span>- John Doe, Class 10 Student</span>
                    </div>
                    <div className="testimonial-card">
                        <div className="testimonial-img"></div>
                        <p>"The best learning experience! Comprehensive and easy to follow with flexible timings."</p>
                        <span>- Jane Smith, Class 12 Student</span>
                    </div>
                </div>
            </div>
            <div className="testimonial-nav">
                {[...Array(totalSlides)].map((_, index) => (
                    <div
                        key={index}
                        className={`testimonial-dot ${currentSlide === index ? 'active' : ''}`}
                        onClick={() => handleDotClick(index)}
                    ></div>
                ))}
            </div>
        </section>
    );
};

export default TestimonialsSection;