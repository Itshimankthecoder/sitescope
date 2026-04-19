import { useState, useEffect } from 'react';

export default function ScoreCircle({ score, size = 160, strokeWidth = 10 }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    let frame;
    let current = 0;
    const step = () => {
      current += 1;
      if (current > score) current = score;
      setAnimatedScore(current);
      if (current < score) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const getColor = (s) => {
    if (s >= 80) return '#39ff14';
    if (s >= 60) return '#ffb800';
    if (s >= 40) return '#ff4d6d';
    return '#ff4d6d';
  };

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-block' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="#1a1f2e" strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={getColor(animatedScore)} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.1s ease' }}
        />
      </svg>
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column'
      }}>
        <span style={{ fontSize: size * 0.3, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: getColor(animatedScore) }}>
          {animatedScore}
        </span>
        <span style={{ fontSize: size * 0.1, color: '#888', marginTop: -4 }}>/ 100</span>
      </div>
    </div>
  );
}
