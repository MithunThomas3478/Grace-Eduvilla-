import React from 'react';
import { Link } from 'react-router-dom';

// ചിത്രങ്ങൾ import ചെയ്യുക
import academicTuitionImg from '../../assets/images/Academic_tuition__1.png';
import foundationProgramImg from '../../assets/images/Foundation_Program_Web.png';
import onlineSchoolingImg from '../../assets/images/Online_schooling.jpg';

const ProgramsSection = () => {
  return (
    <section className="edu-course-area course-area-2 gap-tb-text bg-lighten03">
      <div className="container">
        <div className="section-title section-center">
          <h2 className="title">Programs we offer</h2>
          <span className="shape-line"><i className="icon-19"></i></span>
        </div>
        <div className="single-line-card-container">
          {/* Program Card 1 */}
          <div className="edu-course course-style-2">
            <div className="inner">
              <div className="thumbnail">
                <Link to="/courses/one-to-one-academic-program">
                  <img className="lazy" alt="Academic Tuition" src={academicTuitionImg} />
                </Link>
              </div>
              <div className="content">
                <h5 className="title">
                  <Link to="/courses/one-to-one-academic-program">Academic Tuition</Link>
                </h5>
                <p>Get personalized, one-on-one tuition customized for any syllabus to help you succeed in your studies.</p>
                <ul className="course-meta">
                  <li><i className="fas fa-book-open"></i> 0 Lessons</li>
                  <li><i className="fas fa-star"></i> 5.0</li>
                </ul>
              </div>
            </div>
          </div>
          {/* Program Card 2 */}
          <div className="edu-course course-style-2">
            <div className="inner">
              <div className="thumbnail">
                <Link to="/courses/online-foundation-course">
                  <img className="lazy" alt="Foundation Programs" src={foundationProgramImg} />
                </Link>
              </div>
              <div className="content">
                <h5 className="title">
                  <Link to="/courses/online-foundation-course">Foundation Programs</Link>
                </h5>
                <p>This course strengthens reading, writing, and fundamental skills for academic success.</p>
                <ul className="course-meta">
                  <li><i className="fas fa-book-open"></i> 20 Lessons</li>
                  <li><i className="fas fa-star"></i> 5.0</li>
                </ul>
              </div>
            </div>
          </div>
          {/* Program Card 3 */}
          <div className="edu-course course-style-2">
            <div className="inner">
              <div className="thumbnail">
                <Link to="/courses/online-schooling">
                  <img className="lazy" alt="Online Schooling" src={onlineSchoolingImg} />
                </Link>
              </div>
              <div className="content">
                <h5 className="title">
                  <Link to="/courses/online-schooling">Online Schooling</Link>
                </h5>
                <p>Our program follows the National Education Policy, focusing on academic success and personalized learning.</p>
                <ul className="course-meta">
                  <li><i className="fas fa-book-open"></i> 0 Lessons</li>
                  <li><i className="fas fa-star"></i> 5.0</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;