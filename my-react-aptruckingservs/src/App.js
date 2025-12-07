// src/App.jsx - FINAL VERSION WITH VIDEO BACKGROUND

import React from 'react';
import Header from './components/Header'; 
import Footer from './components/Footer';

// 1. FIX: Changed import path from '../assets/ora2.png' to './assets/ora2.png'
import OraLogo from './assets/ora2.png'; 

// Import the new sectional components
import Services from './components/Services';
import About from './components/About';
import LatestNews from './components/LatestNews';
import ContactUs from './components/ContactUs';

// 1. IMPORT THE VIDEO FILE: Using the correct relative path for React
import OravaVideo from './assets/orav1.mp4'; 


// --- THEME COLORS ---
const GOLD_ACCENT = '#FFD700';
const LIGHT_BLACK_DARKER = '#ffffffff';
const TEXT_LIGHT = '#EAEAEA';
// 1. UPDATED: Increase opacity to 0.65 for a slightly darker effect
const VIDEO_OVERLAY = 'rgba(0, 0, 0, 0.65)'; 

// --- INLINE STYLES ---
const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh', 
    fontFamily: 'Arial, sans-serif',
    backgroundColor: LIGHT_BLACK_DARKER, 
  },
  
  // 2. STYLES FOR THE HOME SECTION CONTAINER
  homeSection: {
    flexGrow: 1, 
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center', 
    alignItems: 'center',    
    textAlign: 'center',
    color: TEXT_LIGHT,
    minHeight: 'calc(100vh - 70px)',
    position: 'relative',    // IMPORTANT: Allows child elements (video/overlay) to be absolutely positioned
    overflow: 'hidden',
  },
  
  // 3. NEW STYLES FOR THE BACKGROUND VIDEO
  videoBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',   // Ensures video covers the full area
    zIndex: 1,            // Keeps it behind the content
    // 2. ADDED: CSS filter to apply a slight blur to the video
    filter: 'blur(2px)', 
  },
  
  // 4. NEW STYLES FOR THE DARK OVERLAY
  contentOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: VIDEO_OVERLAY, // Dark semi-transparent layer (now 65% opacity)
    zIndex: 2,
  },

  // 5. STYLES FOR THE TEXT CONTENT (must be above overlay)
  homeContent: {
    position: 'relative',
    zIndex: 3,
    padding: '40px 20px',
    display: 'flex', // Added display flex to homeContent to align logo/text
    flexDirection: 'column',
    alignItems: 'center',
  },

  // NEW STYLE: For the image itself (Copied from Header.jsx for logo)
  logoImage: {
    height: '80px', 
    width: 'auto',
    marginRight: '8px',
    borderRadius: '4px',
  },
  
  // New style for the logo container in the hero section
 homeLogoContainer: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '3rem',
    fontWeight: 800,
    color: GOLD_ACCENT,
    marginBottom: '20px',
  },
  
  heading: {
    fontSize: '3rem',
    fontWeight: 800,
    color: GOLD_ACCENT, 
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.9)', // Adjusted shadow for contrast
    marginBottom: '20px',
  },
  subHeading: {
    fontSize: '1.5rem',
    fontWeight: 400,
    color: TEXT_LIGHT,
    maxWidth: '600px',
    lineHeight: 1.5,
  }
};


function App() {
  return (
    <div style={styles.app}>
      
      <Header />
      
      {/* 1. HOME SECTION (Target: #home) */}
      <main id="home" style={styles.homeSection}>
        
        {/* VIDEO BACKGROUND ELEMENT */}
        <video 
          style={styles.videoBackground} 
          src={OravaVideo} 
          autoPlay         // Start automatically
          loop             // Play continuously
          muted            // Must be muted for autoplay to work in most browsers
          playsInline      // Improves mobile compatibility
        />
        
        {/* DARK OVERLAY LAYER (Darker now) */}
        <div style={styles.contentOverlay}></div>
        
        {/* TEXT CONTENT */}
        <div style={styles.homeContent}>
          {/* 3. FIX: Re-structured logo usage and removed the erroneous <span> style */}
          <div style={styles.homeLogoContainer}>
            <img src={OraLogo} alt="Orava Logo" style={styles.logoImage} />
            
          </div>
          <p style={styles.subHeading}>
          -  Machine Service you can trust -
          </p>
        </div>
      </main>
      
      {/* 2. SERVICES SECTION (Target: #services) */}
      <Services />
      
      {/* 3. ABOUT SECTION (Target: #about) */}
      <About />
      
      {/* 4. LATEST NEWS SECTION (Target: #news) */}
      <LatestNews />
      
      {/* 5. CONTACT SECTION (Target: #contact) */}
      <ContactUs />

      <Footer />
    </div>
  );
}

export default App;