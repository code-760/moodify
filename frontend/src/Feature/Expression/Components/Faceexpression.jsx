import React from 'react';
import Webcam from 'react-webcam';
import { useEmotionDetection } from '../Utils/Util';
import Playlist from './Playlist';



const Faceexpression = () => {
  const { webcamRef, currentEmotion, isModelLoading, triggerSingleCheck } = useEmotionDetection();

  // Emotion ke hisaab se neon border aur text color select karne ke liye dynamic logic
  const getEmotionThemeColor = () => {
    if (currentEmotion.includes('Happy')) return '#10b981'; // Vibrant Emerald Green
    if (currentEmotion.includes('surprised')) return '#0ea5e9'; // Electric Sky Blue
    if (currentEmotion.includes('Sad')) return '#ef4444'; // Neon Red
    if (currentEmotion.includes('Scanning')) return '#eab308'; // Warning Yellow
    return '#6366f1'; // Premium Indigo (Default/Neutral)
  };

  const themeColor = getEmotionThemeColor();

  return (
    <div className="main">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'start',

          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          padding: '24px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Background Decorative Ambient Glows */}
        <div
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${themeColor}15 0%, transparent 70%)`,
            top: '10%',
            left: '15%',
            zIndex: 0,
            transition: 'all 0.6s ease',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #6366f110 0%, transparent 70%)',
            bottom: '10%',
            right: '10%',
            zIndex: 0,
          }}
        />

        {/* Main Glassmorphic Wrapper Card */}
        <div
          style={{
            zIndex: 1,
            // background: 'rgba(17, 24, 39, 0.7)',
            // backdropFilter: 'blur(16px)',
            // border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '24px',
            padding: '32px',
            // boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            maxWidth: '700px',
          }}
        >
          {/* Viewfinder/Webcam Container */}
          <div
            style={{
              position: 'relative',
              width: '84%',
              aspectRatio: '4/3',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: `0 0 40px -10px ${themeColor}30, inset 0 0 0 1px rgba(255, 255, 255, 0.05)`,
              border: `2px solid ${themeColor}40`,
              backgroundColor: '#0b0f19',
              marginBottom: '32px',
              transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
            }}
          >
            {/* Futuristic Camera Corner Borders */}
            <div
              style={{
                position: 'absolute',
                top: '15px',
                left: '15px',
                width: '15px',
                height: '15px',
                borderTop: '3px solid #ffffff60',
                borderLeft: '3px solid #ffffff60',
                zIndex: 5,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                width: '15px',
                height: '15px',
                borderTop: '3px solid #ffffff60',
                borderRight: '3px solid #ffffff60',
                zIndex: 5,
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '15px',
                left: '15px',
                width: '15px',
                height: '15px',
                borderBottom: '3px solid #ffffff60',
                borderLeft: '3px solid #ffffff60',
                zIndex: 5,
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '15px',
                right: '15px',
                width: '15px',
                height: '15px',
                borderBottom: '3px solid #ffffff60',
                borderRight: '3px solid #ffffff60',
                zIndex: 5,
              }}
            />

            {/* Loading Overlay */}
            {isModelLoading && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 20,
                  background: '#090d16fa',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '20px',
                }}
              >
                {/* Sleek Progress Ring Spinner */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    border: '3px solid rgba(99, 102, 241, 0.1)',
                    borderTop: '3px solid #6366f1',
                    borderRadius: '50%',
                    animation: 'spin 0.8s cubic-bezier(0.4, 0, 0.2, 1) infinite',
                  }}
                />
                <style>{`
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              `}</style>
                <span style={{ fontSize: '0.95rem', fontWeight: '600', color: '#9ca3af', letterSpacing: '0.05em' }}>
                  INITIALIZING AI MODEL...
                </span>
              </div>
            )}

            {/* Webcam Element */}
            <Webcam ref={webcamRef} audio={false} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

            {/* Floating Neon Status HUD */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                background: 'rgba(10, 15, 30, 0.75)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '16px 24px',
                borderRadius: '14px',
                zIndex: 10,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span
                  style={{
                    color: '#4b5563',
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: '700',
                  }}
                >
                  System Output
                </span>
                <span style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '-0.01em' }}>
                  {currentEmotion}
                </span>
              </div>
              {/* Dynamic Status Indicator Dot */}
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: themeColor,
                  boxShadow: `0 0 12px 2px ${themeColor}`,
                  transition: 'all 0.4s ease',
                }}
              />
            </div>
          </div>

          {/* Big Premium Futuristic Trigger Button */}
          <button
            onClick={triggerSingleCheck}
            disabled={isModelLoading}
            style={{
              position: 'relative',
              width: '84%',
              padding: '16px',
              fontSize: '1rem',
              fontWeight: '700',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: '#ffffff',
              backgroundColor: isModelLoading ? '#1f2937' : themeColor,
              border: 'none',
              borderRadius: '14px',
              cursor: isModelLoading ? 'not-allowed' : 'pointer',
              boxShadow: isModelLoading ? 'none' : `0 12px 24px -6px ${themeColor}40`,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              outline: 'none',
              overflow: 'hidden',
            }}
            onMouseOver={(e) => {
              if (!isModelLoading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = `0 16px 28px -4px ${themeColor}60`;
              }
            }}
            onMouseOut={(e) => {
              if (!isModelLoading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = `0 12px 24px -6px ${themeColor}40`;
              }
            }}
          >
            {isModelLoading ? 'System Offline' : 'Scan Expression'}
          </button>
        </div>
      </div>
      <Playlist externalEmotion={currentEmotion} />
    </div>
  );
};

export default Faceexpression;
