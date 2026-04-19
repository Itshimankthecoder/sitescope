import { useState } from 'react';
import FindingCard from './FindingCard';

const getScoreColor = (s) => {
  if (s >= 80) return '#39ff14';
  if (s >= 60) return '#ffb800';
  return '#ff4d6d';
};

export default function SectionAccordion({ section }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      background: '#0d1117', border: '1px solid #1a1f2e', borderRadius: 10,
      marginBottom: 12, overflow: 'hidden',
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer', color: '#e0e0e0',
          fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 600,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 20 }}>{section.icon}</span>
          <span>{section.title}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{
            background: getScoreColor(section.score) + '22',
            color: getScoreColor(section.score),
            padding: '4px 12px', borderRadius: 20, fontSize: 14, fontWeight: 700,
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            {section.score}
          </span>
          <span style={{ fontSize: 18, transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0)' }}>
            ▾
          </span>
        </div>
      </button>
      <div className="section-findings" style={{ padding: '0 20px 16px', display: open ? 'block' : 'none' }}>
        {(section.findings || []).map((f, i) => (
          <FindingCard key={i} finding={f} />
        ))}
      </div>
    </div>
  );
}
