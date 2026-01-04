import React, { useEffect, useState } from 'react';
import { useAudio } from '../context/AudioProvider';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const [showThe, setShowThe] = useState(false);
  const [showFlying, setShowFlying] = useState(false);
  const [showSikh, setShowSikh] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [showScrollUpIndicator, setShowScrollUpIndicator] = useState(false);
  // Custom gallery images
  const galleryImages = [
    '/assets/photo1.jpg',
    '/assets/photo2.jpg',
    '/assets/photo3.jpg',
    '/assets/photo4.jpg',
  ];
  const { setAudioSrc } = useAudio();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      
      setShowThe(scrollY > 200);
      setShowFlying(scrollY > 200);
      setShowSikh(scrollY > 200);
      setShowGallery(scrollY > 700);
      setShowScrollIndicator(scrollY === 0);
      
      // Show scroll up indicator when near the bottom
      setShowScrollUpIndicator(scrollY > maxScroll - 100);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set home page music
  useEffect(() => {
    setAudioSrc('/assets/home-theme.mp3');
    return () => setAudioSrc('');
  }, [setAudioSrc]);

  return (
  <div className="relative min-h-[190vh] bg-black overflow-x-hidden" style={{ overflowY: showScrollUpIndicator ? 'hidden' : 'auto' }}>
      {/* Fixed Poster */}
      <div
        className="fixed top-0 left-0 w-full h-full bg-cover bg-center z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url("/poster.jpg")',
        }}
      />

      {/* Overlay for better text readability */}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60 z-10" />

      {/* ...audio is now handled globally... */}

      {/* Scroll Down Indicator - Fixed position */}
      {showScrollIndicator && (
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
        >
          <span className="text-white text-sm font-light tracking-widest mb-3">SCROLL</span>
          <svg
            className="w-6 h-6 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      )}

      {/* Scroll Up Indicator - Fixed position */}
      {showScrollUpIndicator && (
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
        >
          <svg
            className="w-6 h-6 text-red-500 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
          <span className="text-white text-sm font-light tracking-widest">SCROLL UP</span>
        </motion.div>
      )}

      {/* Content that scrolls over the poster */}
      <div className="relative z-20">
        {/* Spacer to show poster first */}
        <div className="h-screen flex items-center justify-center" />

        {/* Reveal words one by one on scroll */}
        <div className="w-full" style={{ height: '10rem' }} />
  <div className="flex items-center justify-center space-x-16 min-h-[12rem]">
          {/* THE: slides in from left, but starts closer to final spot */}
          <div className="min-w-[8ch] flex justify-center">
            {showThe ? (
              <motion.span
                initial={{ opacity: 0, x: -120 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-white"
                style={{ whiteSpace: 'nowrap' }}
              >
                THE
              </motion.span>
            ) : (
              <span className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-transparent select-none">THE</span>
            )}
          </div>
          {/* FLYING: slides in from bottom, but starts closer to final spot */}
          <div className="min-w-[12ch] flex justify-center">
            {showFlying ? (
              <motion.span
                initial={{ opacity: 0, y: 120 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-red-500"
                style={{ whiteSpace: 'nowrap' }}
              >
                FLYING
              </motion.span>
            ) : (
              <span className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-transparent select-none">FLYING</span>
            )}
          </div>
          {/* SIKH: slides in from right to its final spot */}
          <div className="min-w-[8ch] flex justify-center">
            {showSikh ? (
              <motion.span
                initial={{ opacity: 0, x: '100vw' }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-white"
                style={{ whiteSpace: 'nowrap' }}
              >
                SIKH
              </motion.span>
            ) : (
              <span className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-transparent select-none">SIKH</span>
            )}
          </div>
        </div>
        {/* Add large space between heading and gallery */}
        <div style={{ height: '320px' }} />
        {showGallery && (
          <div className="w-full">
            {galleryImages.map((src, idx) => (
              <section
                key={src}
                className="min-h-[100vh] flex items-center justify-center snap-center"
                style={{ scrollSnapAlign: 'center', margin: 0, padding: 0 }}
              >
                <div className="relative w-full h-[100vh] mx-auto bg-black overflow-hidden flex items-center justify-center">
                  <img
                    src={src}
                    alt={`Gallery ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
