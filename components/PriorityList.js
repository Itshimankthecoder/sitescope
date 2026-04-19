export default function PriorityList({ priorities }) {
  if (!priorities || !priorities.length) return null;

  return (
    <div style={{ marginTop: 24 }}>
      <h3 style={{ fontFamily: "'Syne', sans-serif", color: '#00d9ff', fontSize: 20, marginBottom: 14 }}>
        🎯 Top Priority Fixes
      </h3>
      {priorities.map((p, i) => (
        <div key={i} style={{
          display: 'flex', gap: 14, alignItems: 'flex-start', padding: '12px 16px',
          background: '#0d1117', border: '1px solid #1a1f2e', borderRadius: 8, marginBottom: 8,
        }}>
          <span style={{
            background: '#00d9ff', color: '#080b10', width: 28, height: 28, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: 14, flexShrink: 0, fontFamily: "'Syne', sans-serif",
          }}>{i + 1}</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: '#e0e0e0' }}>{p.title}</div>
            <div style={{ fontSize: 12, color: '#ffb800', marginTop: 4 }}>Impact: {p.impact}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
