const labels = {
  ux: 'UX',
  performance: 'Performance',
  accessibility: 'Accessibility',
  seo: 'SEO',
  security: 'Security',
  content: 'Content',
};

const icons = {
  ux: '🎨',
  performance: '⚡',
  accessibility: '♿',
  seo: '🔍',
  security: '🔒',
  content: '📝',
};

const getColor = (s) => {
  if (s >= 80) return '#39ff14';
  if (s >= 60) return '#ffb800';
  return '#ff4d6d';
};

export default function MiniScoreGrid({ scores }) {
  if (!scores) return null;

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
      gap: 10, marginTop: 20,
    }}>
      {Object.entries(labels).map(([key, label]) => {
        const val = scores[key] ?? 0;
        return (
          <div key={key} style={{
            background: '#0d1117', border: '1px solid #1a1f2e', borderRadius: 8,
            padding: '12px 14px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{icons[key]}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: getColor(val), fontFamily: "'Syne', sans-serif" }}>
              {val}
            </div>
            <div style={{ fontSize: 11, color: '#888', marginTop: 2 }}>{label}</div>
          </div>
        );
      })}
    </div>
  );
}
