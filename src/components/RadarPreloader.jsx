import { useEffect, useState } from 'react';

export default function RadarPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalImages = 50;
    const imagesArray = [];

    // Force minimum preloader time to appreciate the animation
    const startTime = Date.now();

    const checkComplete = () => {
      loadedCount++;
      const currentProgress = Math.round((loadedCount / totalImages) * 100);
      setProgress(currentProgress);

      if (loadedCount === totalImages) {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, 2500 - elapsedTime); // Show for at least 2.5s

        setTimeout(() => {
          setFade(true);
          setTimeout(() => {
            onComplete();
          }, 600); // Wait for fade-out transition
        }, remainingTime);
      }
    };

    for (let i = 1; i <= totalImages; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
      img.onload = checkComplete;
      img.onerror = checkComplete; // Prevent lockup on broken load
      imagesArray.push(img);
    }
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'radial-gradient(circle at 50% 50%, rgba(230, 51, 18, 0.05) 0%, transparent 70%), #0c0a09',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fade ? 0 : 1,
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: fade ? 'none' : 'all',
      }}
    >
      {/* Scan Lines Overlay */}
      <div className="scanlines" style={{ zIndex: 1 }} />

      {/* Futuristic Radar Scanner Display */}
      <div
        style={{
          position: 'relative',
          width: '280px',
          height: '280px',
          border: '1px solid rgba(255, 77, 23, 0.3)',
          borderRadius: '50%',
          boxShadow: 'inset 0 0 30px rgba(255, 77, 23, 0.1), 0 0 20px rgba(255, 77, 23, 0.05)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'blip-glow 3s ease-in-out infinite',
        }}
      >
        {/* Radar Sweep Effect */}
        <div
          className="sweep"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'conic-gradient(from 0deg, rgba(255, 77, 23, 0.45) 0deg, rgba(255, 77, 23, 0.15) 30deg, rgba(255, 77, 23, 0.03) 60deg, transparent 90deg)',
            animation: 'sweep 2.2s linear infinite',
            zIndex: 2,
          }}
        />

        {/* Expanding Ring 1 */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '1px solid rgba(255, 77, 23, 0.25)',
            animation: 'scan-ring-out 2.5s ease-out infinite',
            zIndex: 1,
          }}
        />

        {/* Expanding Ring 2 (Delayed) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '1px solid rgba(255, 77, 23, 0.15)',
            animation: 'scan-ring-out 2.5s ease-out infinite',
            animationDelay: '1.25s',
            zIndex: 1,
          }}
        />

        {/* Crosshair lines */}
        <div style={{ position: 'absolute', width: '100%', height: '1px', background: 'rgba(255, 77, 23, 0.15)', zIndex: 1 }} />
        <div style={{ position: 'absolute', width: '1px', height: '100%', background: 'rgba(255, 77, 23, 0.15)', zIndex: 1 }} />

        {/* Inner Target circles */}
        <div style={{ position: 'absolute', width: '70%', height: '70%', border: '1px dashed rgba(255, 77, 23, 0.15)', borderRadius: '50%', zIndex: 1 }} />
        <div style={{ position: 'absolute', width: '40%', height: '40%', border: '1px dashed rgba(255, 77, 23, 0.2)', borderRadius: '50%', zIndex: 1 }} />

        {/* Floating Scanner Blips */}
        <div style={{ position: 'absolute', top: '25%', left: '70%', width: '6px', height: '6px', background: 'var(--accent-orange)', borderRadius: '50%', animation: 'blip-glow 1.5s infinite', animationDelay: '0.3s', zIndex: 3 }} />
        <div style={{ position: 'absolute', top: '65%', left: '30%', width: '5px', height: '5px', background: 'var(--accent-orange)', borderRadius: '50%', animation: 'blip-glow 2s infinite', animationDelay: '0.8s', zIndex: 3 }} />
        <div style={{ position: 'absolute', top: '45%', left: '48%', width: '8px', height: '8px', background: '#fff', borderRadius: '50%', filter: 'drop-shadow(0 0 4px var(--accent-orange))', zIndex: 3 }} />

        {/* HUD Ticks */}
        <div className="tick t" style={{ position: 'absolute', top: '4px', left: '50%', width: '1px', height: '8px', background: '#fafafa', zIndex: 4 }} />
        <div className="tick b" style={{ position: 'absolute', bottom: '4px', left: '50%', width: '1px', height: '8px', background: '#fafafa', zIndex: 4 }} />
        <div className="tick l" style={{ position: 'absolute', left: '4px', top: '50%', height: '1px', width: '8px', background: '#fafafa', zIndex: 4 }} />
        <div className="tick r" style={{ position: 'absolute', right: '4px', top: '50%', height: '1px', width: '8px', background: '#fafafa', zIndex: 4 }} />

        {/* SMT Agro Custom Logo emblem inside Preloader */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 100 100"
          style={{
            zIndex: 4,
            filter: 'drop-shadow(0 0 10px rgba(255, 77, 23, 0.4))',
          }}
        >
          {/* Glowing seed leaf silhouette */}
          <path
            d="M50 15 C30 35 30 65 50 85 C70 65 70 35 50 15 Z"
            fill="none"
            stroke="var(--accent-orange)"
            strokeWidth="3"
          />
          <path
            d="M50 85 L50 45 C50 45 40 35 35 45 C35 45 45 50 50 50"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M50 55 C50 55 60 45 65 55 C65 55 55 60 50 60"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Loading Progress Percentage */}
      <div
        style={{
          marginTop: '30px',
          textAlign: 'center',
          fontFamily: 'var(--font-display)',
          zIndex: 3,
        }}
      >
        <div
          style={{
            fontSize: '12px',
            letterSpacing: '4px',
            color: 'var(--text-secondary)',
            marginBottom: '8px',
            textTransform: 'uppercase',
            animation: 'preloader-glitch 2s infinite',
          }}
        >
          SMT AGRO / SYSTEM INITIALIZATION
        </div>
        <div
          style={{
            fontSize: '32px',
            fontWeight: '900',
            color: 'var(--text-primary)',
            letterSpacing: '2px',
          }}
        >
          {progress}%
        </div>
      </div>

      {/* Futuristic Progress Bar */}
      <div
        style={{
          width: '240px',
          height: '2px',
          background: 'rgba(255, 77, 23, 0.1)',
          marginTop: '15px',
          position: 'relative',
          borderRadius: '1px',
          overflow: 'hidden',
          zIndex: 3,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: 'var(--accent-orange)',
            boxShadow: '0 0 10px var(--accent-orange)',
            transition: 'width 0.2s ease-out',
          }}
        />
      </div>
    </div>
  );
}
