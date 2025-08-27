import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import DemoModal from '../components/guest/DemoModal';
import StickyDemoButton from '../components/common/StickyDemoButton';
import WhatsAppFloat from '../components/common/WhatsAppFloat';
import BackToTop from '../components/common/BackToTop'; // <-- 1. BackToTop import ചെയ്യുക

const GuestLayout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDemoModal = () => setIsModalOpen(true);
  const closeDemoModal = () => setIsModalOpen(false);

  return (
    <>
      <Header openModal={openDemoModal} />
      
      <main>
        <Outlet context={{ openDemoModal }} />
      </main>
      
      <Footer />
      
      {/* Site-wide common components */}
      <StickyDemoButton openModal={openDemoModal} />
      <WhatsAppFloat />
      <BackToTop /> {/* <-- 2. കമ്പോണന്റ് ഇവിടെ ചേർക്കുക */}
      
      <DemoModal isOpen={isModalOpen} onClose={closeDemoModal} />
    </>
  );
};

export default GuestLayout;