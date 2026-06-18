import { useState, useEffect } from 'react';
import { Shield, Droplet, Sun, Wind, Activity, Compass } from 'lucide-react';

export default function DashboardSection() {
  const [moisture, setMoisture] = useState(48.2);
  const [temp, setTemp] = useState(27.4);
  const [nutrients, setNutrients] = useState({ n: 72, p: 64, k: 88 });
  const [scanProgress, setScanProgress] = useState(0);

  // Animate values slightly to feel alive
  useEffect(() => {
    const timer = setInterval(() => {
      setMoisture(prev => +(prev + (Math.random() - 0.5) * 0.4).toFixed(1));
      setTemp(prev => +(prev + (Math.random() - 0.5) * 0.2).toFixed(1));
      setScanProgress(prev => (prev + 1) % 100);
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      style={{
        width: '100%',
        padding: '120px 40px',
        background: 'radial-gradient(ellipse at bottom, rgba(255, 77, 23, 0.05) 0%, #0a0908 100%)',
        position: 'relative',
        zIndex: 5,
        borderTop: '1px solid rgba(255, 77, 23, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div style={{ maxWidth: '1200px', width: '100%' }}>
        
        {/* Header HUD branding */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--accent-orange)',
              fontSize: '12px',
              letterSpacing: '5px',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            SMT AGRO // BIO-MONITORING DASHBOARD
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '36px',
              fontWeight: '900',
              letterSpacing: '1px',
              margin: '0',
            }}
          >
            PRECISION CROP ANALYTICS
          </h2>
          <div
            style={{
              width: '80px',
              height: '2px',
              background: 'var(--accent-orange)',
              margin: '20px auto 0',
              boxShadow: '0 0 10px var(--accent-orange)',
            }}
          />
        </div>

        {/* Dashboard Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
            width: '100%',
          }}
        >
          {/* Card 1: Soil Moisture */}
          <div className="telemetry-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', letterSpacing: '2px', color: 'var(--accent-orange)' }}>
                SENSOR // 01A
              </span>
              <Droplet size={18} color="var(--accent-orange)" />
            </div>
            <div style={{ fontSize: '38px', fontWeight: 'bold', fontFamily: 'var(--font-display)', margin: '10px 0' }}>
              {moisture}%
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '15px' }}>
              Volumetric Water Content (VWC)
            </div>
            <div style={{ width: '100%', height: '4px', background: 'rgba(255, 77, 23, 0.1)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: `${moisture}%`, height: '100%', background: 'var(--accent-orange)', boxShadow: '0 0 8px var(--accent-orange)', transition: 'width 0.5s ease' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
              <span>THRESHOLD MIN: 35%</span>
              <span>STATUS: OPTIMAL</span>
            </div>
          </div>

          {/* Card 2: Microclimate Telemetry */}
          <div className="telemetry-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', letterSpacing: '2px', color: 'var(--accent-orange)' }}>
                SENSOR // 02B
              </span>
              <Sun size={18} color="var(--accent-orange)" />
            </div>
            <div style={{ fontSize: '38px', fontWeight: 'bold', fontFamily: 'var(--font-display)', margin: '10px 0' }}>
              {temp}°C
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '15px' }}>
              Ambient Air Temperature (Sensor Grid)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px', fontSize: '12px' }}>
              <div style={{ borderLeft: '2px solid rgba(255, 77, 23, 0.3)', paddingLeft: '8px' }}>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', letterSpacing: '1px' }}>BAROMETRIC PRESS</div>
                <div>1013.2 hPa</div>
              </div>
              <div style={{ borderLeft: '2px solid rgba(255, 77, 23, 0.3)', paddingLeft: '8px' }}>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', letterSpacing: '1px' }}>SOLAR FLUX</div>
                <div>845 W/m²</div>
              </div>
            </div>
          </div>

          {/* Card 3: Soil Nutrients */}
          <div className="telemetry-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', letterSpacing: '2px', color: 'var(--accent-orange)' }}>
                SPECTRAL ANALYSIS
              </span>
              <Activity size={18} color="var(--accent-orange)" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
                  <span>NITROGEN (N)</span>
                  <span>{nutrients.n} ppm</span>
                </div>
                <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.1)' }}>
                  <div style={{ width: `${nutrients.n}%`, height: '100%', background: '#ff4d17' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
                  <span>PHOSPHORUS (P)</span>
                  <span>{nutrients.p} ppm</span>
                </div>
                <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.1)' }}>
                  <div style={{ width: `${nutrients.p}%`, height: '100%', background: '#ff4d17' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
                  <span>POTASSIUM (K)</span>
                  <span>{nutrients.k} ppm</span>
                </div>
                <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.1)' }}>
                  <div style={{ width: `${nutrients.k}%`, height: '100%', background: '#ff4d17' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Aerial Drone Diagnostics */}
          <div className="telemetry-card" style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', letterSpacing: '2px', color: 'var(--accent-orange)' }}>
                DRONE COMPASS // PATROL
              </span>
              <Compass size={18} color="var(--accent-orange)" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              {/* Spinning compass mock */}
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  border: '1px solid var(--accent-orange)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `rotate(${scanProgress * 3.6}deg)`,
                  position: 'relative',
                }}
              >
                <div style={{ width: '2px', height: '30px', background: 'var(--accent-orange)', position: 'absolute', top: '0' }} />
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 'bold' }}>AGRO-DRONE #04</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>FLIGHT PATH: SECTOR C</div>
                <div style={{ color: '#22c55e', fontSize: '11px', marginTop: '4px' }}>SCANNING COMPLETE: {scanProgress}%</div>
              </div>
            </div>
          </div>

          {/* Card 5: Shield / Protective Safeguard */}
          <div className="telemetry-card" style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', letterSpacing: '2px', color: 'var(--accent-orange)' }}>
                SAFETY // SECURE SHIELD
              </span>
              <Shield size={18} color="var(--accent-orange)" />
            </div>
            <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#fff', marginBottom: '6px' }}>AUTOMATED IRRIGATION</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
              Automatic safety sprinkler overrides active. Subterranean moisture grid locked.
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', fontSize: '11px', padding: '4px 10px', borderRadius: '4px', marginTop: '15px' }}>
              <span style={{ width: '6px', height: '6px', background: '#22c55e', borderRadius: '50%' }} />
              SHIELD SECURE
            </div>
          </div>

          {/* Card 6: Atmospheric Wind Diagnostics */}
          <div className="telemetry-card" style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', letterSpacing: '2px', color: 'var(--accent-orange)' }}>
                METEOROLOGY // GRID
              </span>
              <Wind size={18} color="var(--accent-orange)" />
            </div>
            <div style={{ fontSize: '38px', fontWeight: 'bold', fontFamily: 'var(--font-display)', margin: '10px 0' }}>
              14.2 <span style={{ fontSize: '18px' }}>km/h</span>
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
              Wind speed heading ENE. Soil evaporation index neutral.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
