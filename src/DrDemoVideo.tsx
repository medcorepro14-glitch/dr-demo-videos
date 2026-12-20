import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';

export const DrDemoVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Zoom muy sutil de cámara para dar sensación cinematográfica
  const scale = interpolate(frame, [0, 300], [1, 1.04], {
    extrapolateRight: 'clamp',
  });

  // Desplazamiento horizontal continuo del trazado ECG
  const ecgShift = (frame * 4.5) % 260;

  // Línea de barrido vertical que recorre la pantalla del ECG
  const scanX = (frame * 6) % 360;

  // Pulso rítmico del indicador de frecuencia (78 BPM ≈ cada 23 frames a 30 fps)
  const beatPulse = Math.sin((frame / 23) * Math.PI * 2);
  const glowOpacity = interpolate(beatPulse, [-1, 1], [0.4, 1]);

  // Parpadeo muy leve típico de un monitor CRT real
  const crtFlicker = 0.97 + Math.sin(frame * 1.3) * 0.03;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050b18',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Contenedor principal con tu imagen real */}
      <div
        style={{
          position: 'relative',
          width: 1080,
          height: 1080,
          transform: `scale(${scale})`,
          filter: `brightness(${crtFlicker})`,
        }}
      >
        <Img
          src={staticFile('Gemini_Generated_Image_263cc6257d9cfab5.jpeg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Ventana del monitor ECG animada sobre la imagen */}
        <div
          style={{
            position: 'absolute',
            left: '21%',
            top: '39%',
            width: '32%',
            height: '24%',
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          {/* Trazado ECG verde fosforescente animado */}
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 360 200"
            preserveAspectRatio="none"
            style={{
              filter: `drop-shadow(0 0 8px rgba(52, 211, 153, ${glowOpacity}))`,
            }}
          >
            <g transform={`translate(${-ecgShift}, 0)`}>
              {[0, 260, 520].map((offset) => (
                <path
                  key={offset}
                  d={`M ${offset} 120 L ${offset + 45} 120 Q ${offset + 58} 92 ${offset + 72} 120 L ${offset + 95} 120 L ${offset + 106} 142 L ${offset + 120} 38 L ${offset + 134} 165 L ${offset + 146} 120 L ${offset + 178} 120 Q ${offset + 202} 78 ${offset + 225} 120 L ${offset + 260} 120`}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* Línea de barrido vertical */}
            <line
              x1={scanX}
              y1="0"
              x2={scanX}
              y2="200"
              stroke="rgba(34, 211, 238, 0.75)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Efecto de líneas de escaneo CRT sutiles sobre toda la imagen */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.14) 0px, rgba(0, 0, 0, 0.14) 2px, transparent 2px, transparent 4px)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Subtítulo clínico inferior */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: 60,
          right: 60,
          backgroundColor: 'rgba(8, 17, 36, 0.92)',
          border: '4px solid #22d3ee',
          borderRadius: 16,
          padding: '28px 36px',
          fontFamily: 'monospace',
          color: '#f8fafc',
          fontSize: 34,
          lineHeight: 1.4,
          textAlign: 'center',
          boxShadow: '0 0 28px rgba(34, 211, 238, 0.25)',
        }}
      >
        <strong style={{ color: '#fbbf24' }}>DR. DEMO:</strong> Ritmo sinusal
        normal a 78 LPM. Onda P positiva antes de cada complejo QRS.
      </div>
    </AbsoluteFill>
  );
};
