import React from 'react';
import { useOutletContext } from 'react-router-dom';

// Component Imports
import ContactSection from '../../components/guest/ContactSection';
import HeroSection from '../../components/guest/HeroSection';

const BoardsPage = () => {
    const { openDemoModal } = useOutletContext();

    return (
        <>
            <HeroSection 
                title="Educational Boards We Offer"
                subtitle="Choose from Multiple Curriculum Options Tailored to Your Academic Goals"
                buttonText="Explore Our Boards"
                openModal={openDemoModal}
                customClassName="boards-page-hero"
                showVideo={true}
            />

            <section className="boards-hero" id="boards">
                <h2>Comprehensive Curriculum Coverage</h2>
                <p>We offer expert tutoring across all major educational boards, ensuring that every student receives curriculum-specific guidance that aligns perfectly with their academic requirements and examination patterns.</p>
            </section>

            <section className="boards-section">
                <div className="boards-container">
                    <div className="boards-grid">
                        {/* CBSE Board */}
                        <div className="board-card cbse-card fade-in">
                            <div className="board-header">
                                <div className="board-icon"><i className="fas fa-graduation-cap"></i></div>
                                <h3 className="board-title">CBSE</h3>
                                <p className="board-subtitle">Central Board of Secondary Education</p>
                            </div>
                            <div className="board-content">
                                <p className="board-description">A national-level board offering a structured curriculum designed to provide comprehensive education with emphasis on conceptual understanding and practical application.</p>
                                <div className="class-levels">
                                    <div className="class-level"><span>Class 1 - 5</span></div>
                                    <div className="class-level"><span>Class 6 - 8</span></div>
                                    <div className="class-level"><span>Class 9 - 10</span></div>
                                    <div className="class-level"><span>Class 11 - 12</span></div>
                                </div>
                                <button className="explore-btn" onClick={openDemoModal}><i className="fas fa-search"></i> Explore Courses</button>
                            </div>
                        </div>

                        {/* ICSE Board */}
                        <div className="board-card icse-card fade-in">
                            <div className="board-header">
                                <div className="board-icon"><i className="fas fa-certificate"></i></div>
                                <h3 className="board-title">ICSE</h3>
                                <p className="board-subtitle">Indian Certificate of Secondary Education</p>
                            </div>
                            <div className="board-content">
                                <p className="board-description">Focuses on a comprehensive and balanced education with detailed syllabi that encourage analytical thinking and in-depth understanding of subjects.</p>
                                <div className="class-levels">
                                    <div className="class-level"><span>Class 1 - 5</span></div>
                                    <div className="class-level"><span>Class 6 - 8</span></div>
                                    <div className="class-level"><span>Class 9 - 10</span></div>
                                    <div className="class-level"><span>Class 11 - 12</span></div>
                                </div>
                                <button className="explore-btn" onClick={openDemoModal}><i className="fas fa-search"></i> Explore Courses</button>
                            </div>
                        </div>

                        {/* IGCSE Board */}
                        <div className="board-card igcse-card fade-in">
                            <div className="board-header">
                                <div className="board-icon"><i className="fas fa-globe"></i></div>
                                <h3 className="board-title">IGCSE</h3>
                                <p className="board-subtitle">International General Certificate of Secondary Education</p>
                            </div>
                            <div className="board-content">
                                <p className="board-description">Globally recognized curriculum that develops creative thinking, inquiry skills, and problem-solving abilities, preparing students for international education.</p>
                                <div className="class-levels">
                                    <div className="class-level"><span>Class 1 - 5</span></div>
                                    <div className="class-level"><span>Class 6 - 8</span></div>
                                    <div className="class-level"><span>Class 9 - 10</span></div>
                                    <div className="class-level"><span>AS & A Levels</span></div>
                                </div>
                                <button className="explore-btn" onClick={openDemoModal}><i className="fas fa-search"></i> Explore Courses</button>
                            </div>
                        </div>

                        {/* State Board */}
                        <div className="board-card state-card fade-in">
                            <div className="board-header">
                                <div className="board-icon"><i className="fas fa-map-marker-alt"></i></div>
                                <h3 className="board-title">State Board</h3>
                                <p className="board-subtitle">State-specific Curriculum</p>
                            </div>
                            <div className="board-content">
                                <p className="board-description">State-specific curriculum tailored to regional educational needs, focusing on local context while maintaining national educational standards.</p>
                                <div className="class-levels">
                                    <div className="class-level"><span>Class 1 - 5</span></div>
                                    <div className="class-level"><span>Class 6 - 8</span></div>
                                    <div className="class-level"><span>Class 9 - 10</span></div>
                                    <div className="class-level"><span>Class 11 - 12</span></div>
                                </div>
                                <button className="explore-btn" onClick={openDemoModal}><i className="fas fa-search"></i> Explore Courses</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Section */}
            <section className="why-choose">
                <h2>Why Choose Grace Eduvilla for Your Board?</h2>
                <div className="benefits-grid">
                    <div className="benefit-card">
                        <i className="fas fa-chalkboard-teacher"></i>
                        <h3>Board-Specific Expertise</h3>
                        <p>Our tutors are specialized in their respective boards with deep understanding of curriculum requirements, examination patterns, and marking schemes.</p>
                    </div>
                    <div className="benefit-card">
                        <i className="fas fa-book-open"></i>
                        <h3>Curriculum Alignment</h3>
                        <p>All our teaching materials and methodologies are perfectly aligned with your chosen board's syllabus and examination requirements.</p>
                    </div>
                    <div className="benefit-card">
                        <i className="fas fa-chart-line"></i>
                        <h3>Performance Tracking</h3>
                        <p>Regular assessments and progress tracking based on your board's evaluation criteria to ensure optimal academic performance.</p>
                    </div>
                    <div className="benefit-card">
                        <i className="fas fa-clock"></i>
                        <h3>Flexible Scheduling</h3>
                        <p>Adaptable timing options that work around your school schedule and examination timetables for all boards.</p>
                    </div>
                    <div className="benefit-card">
                        <i className="fas fa-users"></i>
                        <h3>Peer Learning</h3>
                        <p>Connect with students from the same board for collaborative learning and shared academic experiences.</p>
                    </div>
                    <div className="benefit-card">
                        <i className="fas fa-trophy"></i>
                        <h3>Proven Results</h3>
                        <p>Consistent track record of excellent results across all boards with students achieving their target grades and beyond.</p>
                    </div>
                </div>
            </section>

            <ContactSection />
        </>
    );
};

export default BoardsPage;



