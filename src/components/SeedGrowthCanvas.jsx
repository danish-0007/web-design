import { useEffect, useRef, useState } from 'react';

export default function SeedGrowthCanvas({ scrollProgress }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const [currentStage, setCurrentStage] = useState(0);

  // Define the stages
  const stages = [
    {
      title: "STAGE 01 // GENESIS DESCEND",
      tagline: "Formulating the ultimate genetic sequence. The golden seed descends from the atmosphere.",
      range: [0, 0.20],
      coord: "28.4595° N, 77.0266° E",
      depth: "ALTITUDE: 15.4m"
    },
    {
      title: "STAGE 02 // SUBTERRANEAN IMPACT",
      tagline: "Establishing anchorage in the fertile soil bed. Soil impact registers at 10.2 m/s.",
      range: [0.20, 0.40],
      coord: "28.4595° N, 77.0266° E",
      depth: "DEPTH: -0.05m"
    },
    {
      title: "STAGE 03 // ROOT GRID INITIALIZATION",
      tagline: "Primary roots branch outward, establishing high-efficiency moisture and nutrient networks.",
      range: [0.40, 0.60],
      coord: "28.4595° N, 77.0266° E",
      depth: "DEPTH: -0.45m"
    },
    {
      title: "STAGE 04 // SPARK OF EMERGENCE",
      tagline: "Resilient stem breaches the soil crust. Initializing chlorophyll synthesis and sun-tracking telemetry.",
      range: [0.60, 0.80],
      coord: "28.4595° N, 77.0266° E",
      depth: "HEIGHT: +0.25m"
    },
    {
      title: "STAGE 05 // MATURE ECOSYSTEM",
      tagline: "Transitioning to a fully developed, bio-diverse forest. The ultimate yield of SMT Agro.",
      range: [0.80, 1.00],
      coord: "28.4595° N, 77.0266° E",
      depth: "FOREST DENSITY: 92%"
    }
  ];

  const [imagesLoadedCount, setImagesLoadedCount] = useState(0);

  // Preload frames in reference to avoid re-renders
  useEffect(() => {
    let count = 0;
    for (let i = 1; i <= 50; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.onload = () => {
        count++;
        setImagesLoadedCount(count);
        if (i === 1) {
          drawFrame();
        }
      };
      img.onerror = () => {
        count++;
        setImagesLoadedCount(count);
      };
      img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
      imagesRef.current.push(img);
    }

    // Handle canvas drawing on window resize
    const handleResize = () => {
      drawFrame();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine current active stage index
  useEffect(() => {
    const activeIndex = stages.findIndex(
      (s) => scrollProgress >= s.range[0] && scrollProgress <= s.range[1]
    );
    if (activeIndex !== -1) {
      setCurrentStage(activeIndex);
    }
  }, [scrollProgress]);

  // Canvas drawing function with cover styling
  const drawFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate frame index (1 to 50)
    const totalFrames = 50;
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.floor(scrollProgress * totalFrames)
    );

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete) return;

    // Adjust canvas dimensions to device screen size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Drawing equivalent of object-fit: cover
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    let drawWidth, drawHeight, drawX, drawY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      drawX = 0;
      drawY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      drawX = (canvas.width - drawWidth) / 2;
      drawY = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  // Redraw whenever scroll progress or image loading count updates
  useEffect(() => {
    drawFrame();
  }, [scrollProgress, imagesLoadedCount]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#070605',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100vw',
          height: '100vh',
          zIndex: 1,
        }}
      />

      {/* Cinematic Vignette Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, transparent 40%, rgba(10, 9, 8, 0.9) 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Futuristic HUD Telemetry Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          pointerEvents: 'none',
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-display)',
        }}
      >
        {/* Top HUD elements */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', letterSpacing: '3px', color: 'rgba(255, 255, 255, 0.4)' }}>
          <div>
            COORDS // <span style={{ color: 'var(--accent-orange)' }}>{stages[currentStage]?.coord}</span>
          </div>
          <div>
            SEED GROWTH TELEMETRY SYSTEM // v1.0.8
          </div>
          <div>
            STATUS: <span style={{ color: '#22c55e', textShadow: '0 0 5px rgba(34, 197, 94, 0.4)' }}>ONLINE</span>
          </div>
        </div>

        {/* Horizontal divider gridlines */}
        <div
          style={{
            position: 'absolute',
            top: '80px',
            left: '40px',
            right: '40px',
            height: '1px',
            background: 'rgba(255, 77, 23, 0.15)',
          }}
        />

        {/* Center crosshair overlay (minimalist) */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '60px',
            height: '60px',
            border: '1px solid rgba(255, 77, 23, 0.25)',
            borderRadius: '50%',
          }}
        >
          <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', height: '1px', background: 'rgba(255, 77, 23, 0.4)' }} />
          <div style={{ position: 'absolute', left: '50%', top: '0', bottom: '0', width: '1px', background: 'rgba(255, 77, 23, 0.4)' }} />
        </div>

        {/* Side HUD Telemetry Gauges */}
        <div
          style={{
            position: 'absolute',
            left: '40px',
            top: '120px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            fontSize: '10px',
            letterSpacing: '2px',
            color: 'var(--text-secondary)',
          }}
        >
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)' }}>ZOOM INDICATOR</div>
            <div style={{ color: '#fff', fontSize: '13px', fontWeight: 'bold' }}>1.00x</div>
          </div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)' }}>SPECTRAL INDEX</div>
            <div style={{ color: 'var(--accent-orange)', fontSize: '13px' }}>NDVI: 0.84</div>
          </div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)' }}>STAGE PROGRESS</div>
            <div style={{ color: '#fff', fontSize: '13px' }}>{Math.round(scrollProgress * 100)}%</div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            right: '40px',
            top: '120px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '20px',
            fontSize: '10px',
            letterSpacing: '2px',
            color: 'var(--text-secondary)',
          }}
        >
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)' }}>ALTITUDE / STAGE</div>
            <div style={{ color: '#fff', fontSize: '13px', textAlign: 'right', fontWeight: 'bold' }}>
              {stages[currentStage]?.depth}
            </div>
          </div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)' }}>WEATHER STATUS</div>
            <div style={{ color: '#fff', fontSize: '13px', textAlign: 'right' }}>28°C // STABLE</div>
          </div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)' }}>COMPASS HEADING</div>
            <div style={{ color: 'var(--accent-orange)', fontSize: '13px', textAlign: 'right' }}>184° S</div>
          </div>
        </div>

        {/* Bottom HUD Stage descriptions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          {/* Main Cinematic Text Display */}
          <div style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--accent-orange)',
                letterSpacing: '5px',
                fontWeight: 'bold',
                textShadow: '0 0 10px rgba(255, 77, 23, 0.4)',
              }}
            >
              {stages[currentStage]?.title}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                lineHeight: '1.5',
                color: '#fff',
                fontWeight: '300',
                letterSpacing: '0.5px',
              }}
            >
              {stages[currentStage]?.tagline}
            </div>
          </div>

          {/* Quick HUD Navigation */}
          <div
            style={{
              display: 'flex',
              gap: '15px',
              fontSize: '10px',
              color: 'rgba(255,255,255,0.2)',
            }}
          >
            {stages.map((s, idx) => (
              <div
                key={idx}
                style={{
                  color: currentStage === idx ? 'var(--accent-orange)' : 'inherit',
                  borderBottom: currentStage === idx ? '1px solid var(--accent-orange)' : 'none',
                  paddingBottom: '4px',
                  fontWeight: currentStage === idx ? 'bold' : 'normal',
                }}
              >
                0{idx + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
