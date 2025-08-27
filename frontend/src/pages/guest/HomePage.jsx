import React from 'react';
import { useOutletContext } from 'react-router-dom';

// Component Imports
import HeroSection from '../../components/guest/HeroSection';
import AboutSection from '../../components/guest/AboutSection';
import FeaturesSection from '../../components/guest/FeaturesSection';
import ProgramsSection from '../../components/guest/ProgramsSection';
import BoardsSection from '../../components/guest/BoardsSection';
import TestimonialsSection from '../../components/guest/TestimonialsSection';
import ContactSection from '../../components/guest/ContactSection';

const HomePage = () => {
    // GuestLayout-ൽ നിന്ന് context വഴി ഫംഗ്ഷൻ സ്വീകരിക്കുന്നു
    const { openDemoModal } = useOutletContext();

    return (
        <>
            <HeroSection 
                title="Welcome to Grace Eduvilla"
                subtitle="Empowering Learning, Realizing Ambitions"
                buttonText="Book Free Demo Class"
                openModal={openDemoModal}
                customClassName="home-page-hero" 
                showVideo={true}
            />
            
            <AboutSection />
            <FeaturesSection />
            <ProgramsSection />
            <BoardsSection openModal={openDemoModal} />
            <TestimonialsSection />
            <ContactSection />
        </>
    );
};

export default HomePage;