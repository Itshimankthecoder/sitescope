export default function FindingCard({ finding }) {
  const severityColors = {
    critical: { bg: '#ff4d6d22', border: '#ff4d6d', text: '#ff4d6d', label: 'CRITICAL' },
    warning: { bg: '#ffb80022', border: '#ffb800', text: '#ffb800', label: 'WARNING' },
    info: { bg: '#00d9ff22', border: '#00d9ff', text: '#00d9ff', label: 'INFO' },
    pass: { bg: '#39ff1422', border: '#39ff14', text: '#39ff14', label: 'PASS' },
  };

  const s = severityColors[finding.severity] || severityColors.info;

  return (
    <div style={{
      background: s.bg, border: `1px solid ${s.border}33`, borderRadius: 8,
      padding: '14px 18px', marginBottom: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <span style={{
          background: s.border, color: '#080b10', fontSize: 10, fontWeight: 700,
          padding: '2px 8px', borderRadius: 4, letterSpacing: 1,
        }}>{s.label}</span>
        <span style={{ fontWeight: 600, fontSize: 14, color: '#e0e0e0' }}>{finding.title}</span>
      </div>
      <p style={{ margin: '0 0 6px', fontSize: 13, color: '#aaa', lineHeight: 1.5 }}>{finding.description}</p>
      {finding.fix && (
        <p style={{ margin: 0, fontSize: 12, color: s.text, lineHeight: 1.4 }}>
          💡 Fix: {finding.fix}
        </p>
      )}
    </div>
  );
}
