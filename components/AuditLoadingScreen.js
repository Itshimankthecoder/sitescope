import { useState, useEffect } from 'react';

const steps = [
  { label: 'Fetching website HTML...', icon: '🌐' },
  { label: 'Parsing DOM structure...', icon: '🏗️' },
  { label: 'Analyzing UX patterns...', icon: '🎨' },
  { label: 'Measuring performance signals...', icon: '⚡' },
  { label: 'Checking accessibility compliance...', icon: '♿' },
  { label: 'Scanning SEO elements...', icon: '🔍' },
  { label: 'Auditing security headers...', icon: '🔒' },
  { label: 'Evaluating content quality...', icon: '📝' },
  { label: 'Generating AI report...', icon: '🤖' },
];

export default function AuditLoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      minHeight: '100vh', background: '#080b10', display: 'flex',
      alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
      padding: 20,
    }}>
      <div style={{ marginBottom: 30 }}>
        <div style={{
          width: 60, height: 60, border: '3px solid #1a1f2e', borderTop: '3px solid #00d9ff',
          borderRadius: '50%', animation: 'spin 1s linear infinite',
        }} />
        <style jsx>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        `}</style>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", color: '#00d9ff', fontSize: 24, marginBottom: 8 }}>
        Scanning Website
      </h2>
      <p style={{ color: '#888', fontSize: 13, marginBottom: 30 }}>
        This usually takes 15-30 seconds
      </p>
      <div style={{ width: '100%', maxWidth: 400 }}>
        {steps.map((step, i) => {
          const isActive = i === currentStep;
          const isDone = i < currentStep;
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '8px 12px',
              borderRadius: 6, marginBottom: 4,
              background: isActive ? '#00d9ff11' : 'transparent',
              opacity: isDone ? 0.5 : i > currentStep ? 0.2 : 1,
              transition: 'all 0.3s ease',
            }}>
              <span style={{ fontSize: 16 }}>
                {isDone ? '✅' : isActive ? step.icon : '⬜'}
              </span>
              <span style={{
                fontSize: 13, color: isActive ? '#00d9ff' : '#888',
                fontWeight: isActive ? 600 : 400,
                animation: isActive ? 'pulse 1.5s ease-in-out infinite' : 'none',
              }}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
