import React from 'react';

// ❗ ഈ ചിത്രങ്ങൾ src/assets/images/ ഫോൾഡറിൽ ഉണ്ടെന്ന് ഉറപ്പുവരുത്തുക
import cbseLogo from '../../assets/images/CBSE-Black.png';
import icseLogo from '../../assets/images/ICSE.avif';
import igcseLogo from '../../assets/images/igcse.png';
import keralaLogo from '../../assets/images/Government_of_Kerala_Logo.svg.png';

const BoardsSection = ({ openModal }) => {
    return (
        <section className="board" id="board">
            <h2>Educational Boards We Offer</h2>
            <div className="board-container">
                <div className="board-card">
                    <div className="board-img">
                        <img src={cbseLogo} alt="CBSE Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className="board-content">
                        <h3>CBSE</h3>
                        <p>Central Board of Secondary Education - A national-level board.</p>
                        <button className="explore-btn" onClick={openModal}>Explore Classes</button>
                    </div>
                </div>
                <div className="board-card">
                    <div className="board-img">
                        <img src={icseLogo} alt="ICSE Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className="board-content">
                        <h3>ICSE</h3>
                        <p>Indian Certificate of Secondary Education - Comprehensive education.</p>
                        <button className="explore-btn" onClick={openModal}>Explore Classes</button>
                    </div>
                </div>
                <div className="board-card">
                    <div className="board-img">
                        <img src={igcseLogo} alt="IGCSE Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className="board-content">
                        <h3>IGCSE</h3>
                        <p>International General Certificate of Secondary Education.</p>
                        <button className="explore-btn" onClick={openModal}>Explore Classes</button>
                    </div>
                </div>
                <div className="board-card">
                    <div className="board-img">
                        <img src={keralaLogo} alt="State Board Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className="board-content">
                        <h3>State Board</h3>
                        <p>State-specific curriculum tailored to regional needs.</p>
                        <button className="explore-btn" onClick={openModal}>Explore Classes</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BoardsSection;