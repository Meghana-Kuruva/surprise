import React, { useEffect, useState, useRef } from "react";
import Confetti from "react-confetti";
import "./BirthdayHome.css";

import img1 from "../assets/aa_1.jpeg";
import img2 from "../assets/aa_2.jpeg";
import img3 from "../assets/aa_3.jpeg";
import img4 from "../assets/aa_4.jpeg";
import img5 from "../assets/aa_5.jpeg";
import img6 from "../assets/aa_6.jpeg";
import videoFile from "../assets/aa_7.mp4";
import wishingAudioFile from "../assets/aa_8.mp4";

const BirthdayHome = ({ name = "Rahul" }) => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const [showText, setShowText] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showAudio, setShowAudio] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const audioRef = useRef(null);
  const videoRef = useRef(null);

  const images = [img1, img2, img3, img4, img5, img6];

  // Resize listener
  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fade intro text
  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Play background wishing audio ONLY ONCE
useEffect(() => {
  if (audioRef.current) {
    const playBackground = async () => {
      try {
        audioRef.current.currentTime = 0;
        audioRef.current.loop = false;  
        await audioRef.current.play();
      } catch (err) {
        console.log("Autoplay blocked, will play after user clicks.", err);
      }
    };
    playBackground();
  }
}, []);

  // Opening gallery
  const handleRevealClick = () => {
    setShowGallery(true);
  };

  // Moving to audio surprise
  const handleGalleryToAudio = () => {
    setShowGallery(false);
    setShowAudio(true);

    // Play video/audio ONLY ON CLICK
    setTimeout(() => {
      if (videoRef.current) videoRef.current.play();
    }, 300);
  };

  // Moving to final message
  const handleAudioToMessage = () => {
    setShowAudio(false);
    setShowFinalMessage(true);
  };

  // Gallery next/prev
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Close everything
  const closeGallery = () => {
    setShowGallery(false);
    setShowAudio(false);
    setShowFinalMessage(false);
    setCurrentImageIndex(0);
  };

  return (
    <div style={styles.container}>
      <div style={styles.background} />

      <Confetti width={windowSize.width} height={windowSize.height} />

      {/* 🔥 Background wishing audio */}
      <audio ref={audioRef} src={wishingAudioFile}  />

      <div style={styles.orbLeft} />
      <div style={styles.orbRight} />

      {/* Home Page */}
      {!showGallery && !showAudio && !showFinalMessage ? (
        <div style={{ ...styles.textSection, opacity: showText ? 1 : 0 }}>
          <h1 style={styles.title}>🎉 Happy 20th Birthday {name}! 🎂</h1>
          <p style={styles.subtitle}>Another year older, wiser & amazing </p>

          <button
            onClick={handleRevealClick}
            style={styles.button}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          >
             Click to Reveal Your Surprise
          </button>
        </div>
      ) : showFinalMessage ? (
        // Final Message
        <div style={styles.messageContainer}>
          <button onClick={closeGallery} style={styles.closeButton}>
            ✕
          </button>

          <div style={styles.messageContent}>
            <h2 style={styles.messageTitle}> Special Message </h2>

            <p style={styles.message}>
              Many more happy returns of the day, Anirudh! 🎉
            </p>

            <p style={styles.message2}>
              Wishing you a year filled with joy, success & unforgettable
              memories! ✨ 
            </p>

            <button
              onClick={closeGallery}
              style={styles.restartButton}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            >
              🎊 Celebrate Again
            </button>
          </div>
        </div>
      ) : showAudio ? (
        // Audio Surprise Page
        <div style={styles.audioContainer}>
          <button onClick={closeGallery} style={styles.closeButton}>
            ✕
          </button>

          <div style={styles.audioContent}>
            <h2 style={styles.audioTitle}>🎵 Audio Surprise Message 🎵</h2>

            <div style={styles.audioPlayerWrapper}>
              <video
                ref={videoRef}
                style={styles.audioPlayer}
                controls
                src={videoFile}
              />
            </div>

            <p style={styles.audioMessage}>you asked for it right ,  here it is .....</p> 

            <button
              onClick={handleAudioToMessage}
              style={styles.nextButton}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            >
               See Final Message →
            </button>
          </div>
        </div>
      ) : (
        // Gallery Page
        <div style={styles.galleryContainer}>
          <button onClick={closeGallery} style={styles.closeButton}>
            ✕
          </button>

          <div style={styles.galleryContent}>
            <h2 style={styles.galleryTitle}>📸 Gallery of Memories 📸</h2>

            <div style={styles.imageDisplayWrapper}>
              <img
                src={images[currentImageIndex]}
                alt="memory"
                style={styles.mainImage}
              />

              <div style={styles.imageCounter}>
                {currentImageIndex + 1} / {images.length}
              </div>
            </div>

            <div style={styles.navButtons}>
              <button onClick={prevImage} style={styles.navButton}>
                ← Previous
              </button>
              <button onClick={nextImage} style={styles.navButton}>
                Next →
              </button>
            </div>

            <div style={styles.thumbnailStrip}>
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="thumb"
                  style={{
                    ...styles.thumbnail,
                    border:
                      idx === currentImageIndex
                        ? "3px solid #ff00ff"
                        : "3px solid rgba(255,255,255,0.3)",
                    opacity: idx === currentImageIndex ? 1 : 0.7,
                  }}
                  onClick={() => setCurrentImageIndex(idx)}
                />
              ))}
            </div>

            <button
              onClick={handleGalleryToAudio}
              style={styles.nextSurpriseButton}
            >
              🎧 Hear Audio Surprise →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// STYLE OBJECTS (unchanged)
const styles = {
  container: {
    position: "relative",
    width: "100vw",
    height: "100vh",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },
  background: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(135deg, #6b2d7e, #4c1d95, #ec4899)",
    opacity: 0.9,
    zIndex: -2,
  },
  orbLeft: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "rgba(236,72,153,0.2)",
    borderRadius: "50%",
    filter: "blur(60px)",
    top: "-100px",
    left: "-100px",
    zIndex: -1,
  },
  orbRight: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "rgba(59,130,246,0.2)",
    borderRadius: "50%",
    filter: "blur(60px)",
    bottom: "-100px",
    right: "-100px",
    zIndex: -1,
  },
  textSection: {
    position: "relative",
    textAlign: "center",
    transition: "opacity 1s ease-out",
    zIndex: 10,
  },
  title: {
    fontSize: "clamp(2rem, 8vw, 5rem)",
    fontWeight: "900",
    marginBottom: "1.5rem",
    textShadow: "0 0 20px rgba(255,255,255,0.6)",
  },
  subtitle: {
    fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
    color: "#e5e7eb",
    marginBottom: "2rem",
  },
  button: {
    padding: "0.75rem 2rem",
    background: "linear-gradient(135deg, #6366f1, #9333ea, #ec4899)",
    color: "white",
    border: "none",
    borderRadius: "50px",
    fontSize: "1.125rem",
    fontWeight: "600",
    cursor: "pointer",
  },
  galleryContainer: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.95)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
    zIndex: 1000,
  },
  galleryContent: {
    width: "100%",
    maxWidth: "1200px",
    textAlign: "center",
  },
  galleryTitle: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "1rem",
  },
  imageDisplayWrapper: {
    width: "100%",
    maxWidth: "500px",
    height: "400px",
    margin: "auto",
    borderRadius: "20px",
    overflow: "hidden",
    position: "relative",
  },
  mainImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  imageCounter: {
    position: "absolute",
    bottom: "1rem",
    right: "1rem",
    background: "rgba(0,0,0,0.7)",
    padding: "0.5rem 1rem",
    borderRadius: "20px",
  },
  navButtons: {
    marginTop: "1rem",
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
  },
  navButton: {
    padding: "0.75rem 1.5rem",
    background: "linear-gradient(135deg, #6366f1, #9333ea)",
    borderRadius: "50px",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  thumbnailStrip: {
    marginTop: "1rem",
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    justifyContent: "center",
  },
  thumbnail: {
    width: "80px",
    height: "80px",
    borderRadius: "10px",
    objectFit: "cover",
    cursor: "pointer",
  },
  nextSurpriseButton: {
    marginTop: "1.5rem",
    padding: "1rem 2rem",
    background: "linear-gradient(135deg, #ec4899, #f59e0b)",
    border: "none",
    borderRadius: "50px",
    color: "white",
    cursor: "pointer",
  },
  audioContainer: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.95)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
    zIndex: 1000,
  },
  audioContent: {
    textAlign: "center",
  },
  audioTitle: {
    fontSize: "2rem",
    fontWeight: "bold",
  },
  audioPlayerWrapper: {
    marginTop: "1rem",
  },
  audioPlayer: {
    width: "100%",
    maxWidth: "800px",
    borderRadius: "20px",
  },
  audioMessage: {
    marginTop: "1rem",
    fontSize: "1.25rem",
    color: "#60a5fa",
  },
  nextButton: {
    marginTop: "1rem",
    padding: "0.75rem 1.5rem",
    background: "linear-gradient(135deg, #6366f1, #9333ea)",
    borderRadius: "50px",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  messageContainer: {
    position: "fixed",
    inset: 0,
    background: "linear-gradient(135deg, #1e1b4b, #2d1b69, #1a1a2e)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
    zIndex: 1000,
  },
  messageContent: {
    textAlign: "center",
    maxWidth: "600px",
  },
  messageTitle: {
    fontSize: "2.5rem",
    fontWeight: "bold",
  },
  message: {
    marginTop: "1rem",
    fontSize: "1.5rem",
    color: "#fbbf24",
  },
  message2: {
    marginTop: "0.5rem",
    fontSize: "1.25rem",
    color: "white",
  },
  restartButton: {
    marginTop: "1.5rem",
    padding: "1rem 2rem",
    background: "linear-gradient(135deg, #ec4899, #6366f1)",
    borderRadius: "50px",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  closeButton: {
    position: "absolute",
    top: "1rem",
    right: "1rem",
    width: "50px",
    height: "50px",
    background: "linear-gradient(135deg, #ec4899, #6366f1)",
    color: "white",
    borderRadius: "50%",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
  },
};

export default BirthdayHome;
