import React, { useState, useEffect } from 'react';

const Preloader = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1000); // 1 സെക്കൻഡ് കഴിഞ്ഞ് പ്രീലോഡർ മാറും

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${!visible ? 'fade-out' : ''}`}>
      <div className="preloader-spinner"></div>
    </div>
  );
};

export default Preloader;