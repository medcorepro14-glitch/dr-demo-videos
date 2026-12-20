import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const DrDemoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Movimiento de Dr. Demo caminando desde el borde hacia el monitor ECG
  const doctorX = interpolate(frame, [0, 90, 210, 300], [-120, 180, 180, 240], {
    extrapolateRight: 'clamp',
  });

  // Desplazamiento horizontal continuo del trazado ECG
  const ecgShift = (frame * 6) % 400;

  // Texto que aparece progresivamente
  const titleOpacity = interpolate(frame, [15, 45], [0, 1], { extrapolateRight: 'clamp' });
  const calloutOpacity = interpolate(frame, [100, 130], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050b18',
        color: '#22d3ee',
        fontFamily: 'monospace',
        padding: 60,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Cabecera estilo monitor retro */}
      <div style={{ opacity: titleOpacity, textAlign: 'center', marginTop: 80 }}>
        <div style={{ fontSize: 32, color: '#fbbf24', letterSpacing: 4 }}>
          MEDCORE PRO // RITMOECG
        </div>
        <h1 style={{ fontSize: 64, color: '#22d3ee', margin: '20px 0' }}>
          RITMO SINUSAL NORMAL
        </h1>
        <div style={{ fontSize: 36, color: '#34d399' }}>FC: 75 LPM • REGULAR</div>
      </div>

      {/* Monitor ECG procedural */}
      <div
        style={{
          backgroundColor: '#081124',
          border: '6px solid #22d3ee',
          borderRadius: 24,
          padding: 30,
          height: 420,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 0 40px rgba(34, 211, 238, 0.25)',
        }}
      >
        <svg width={width - 180} height={340} viewBox="0 0 800 300">
          {/* Cuadrícula de fondo */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(34,211,238,0.15)" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="800" height="300" fill="url(#grid)" />

          {/* Trazado ECG en movimiento */}
          <g transform={`translate(${-ecgShift}, 0)`}>
            {[0, 400, 800].map((offset) => (
              <path
                key={offset}
                d={`M ${offset} 180 L ${offset + 80} 180 Q ${offset + 100} 140 ${offset + 120} 180 L ${offset + 150} 180 L ${offset + 165} 210 L ${offset + 185} 60 L ${offset + 205} 240 L ${offset + 220} 180 L ${offset + 260} 180 Q ${offset + 295} 120 ${offset + 330} 180 L ${offset + 400} 180`}
                fill="none"
                stroke="#34d399"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Zona inferior: Dr. Demo pixel-art + cuadro de diálogo */}
      <div style={{ position: 'relative', height: 500, marginBottom: 120 }}>
        {/* Globo de diálogo clínico */}
        <div
          style={{
            opacity: calloutOpacity,
            backgroundColor: '#081124',
            border: '4px solid #fbbf24',
            borderRadius: 16,
            padding: '28px 36px',
            fontSize: 34,
            color: '#f8fafc',
            lineHeight: 1.4,
            marginBottom: 40,
          }}
        >
          <strong style={{ color: '#fbbf24' }}>Dr. Demo:</strong> Onda P positiva en DII antes de cada QRS. Intervalo PR normal y ritmo regular.
        </div>

        {/* Personaje Dr. Demo (estilo sprite retro simplificado) */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: doctorX,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Cabeza */}
          <div style={{ width: 90, height: 90, backgroundColor: '#fde68a', border: '6px solid #040914', borderRadius: 12 }} />
          {/* Bata médica */}
          <div style={{ width: 120, height: 150, backgroundColor: '#f8fafc', border: '6px solid #040914', borderRadius: 8, marginTop: -6, position: 'relative' }}>
            <div style={{ width: 24, height: 24, backgroundColor: '#22d3ee', position: 'absolute', top: 20, right: 20, borderRadius: 4 }} />
          </div>
          {/* Piernas */}
          <div style={{ display: 'flex', gap: 20 }}>
            <div style={{ width: 32, height: 60, backgroundColor: '#1e293b', border: '5px solid #040914' }} />
            <div style={{ width: 32, height: 60, backgroundColor: '#1e293b', border: '5px solid #040914' }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
