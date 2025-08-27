import React from 'react';

const StickyDemoButton = ({ openModal }) => {
  return (
    <button className="demo-book-sticky" onClick={openModal}>
      Book a Demo
    </button>
  );
};

export default StickyDemoButton;