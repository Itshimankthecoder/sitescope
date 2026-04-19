import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const categories = [
  { label: 'UX', icon: '🎨' },
  { label: 'Performance', icon: '⚡' },
  { label: 'Accessibility', icon: '♿' },
  { label: 'SEO', icon: '🔍' },
  { label: 'Security', icon: '🔒' },
  { label: 'Content', icon: '📝' },
];

const gradeColor = (g) => {
  if (g === 'A') return '#39ff14';
  if (g === 'B') return '#39ff14';
  if (g === 'C') return '#ffb800';
  if (g === 'D') return '#ff4d6d';
  return '#ff4d6d';
};

export default function Home() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [recentAudits, setRecentAudits] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecent();
  }, []);

  async function fetchRecent() {
    try {
      const res = await fetch('/api/audits');
      const data = await res.json();
      setRecentAudits(data.filter((a) => a.status === 'done').slice(0, 10));
    } catch (err) {
      console.error('Failed to fetch recent audits:', err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!url.trim()) return;

    try {
      new URL(url.startsWith('http') ? url : 'https://' + url);
    } catch {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/create-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.startsWith('http') ? url : 'https://' + url }),
      });
      const data = await res.json();
      if (data.id) {
        router.push(`/audit/${data.id}`);
      } else {
        setError(data.error || 'Failed to create audit');
        setLoading(false);
      }
    } catch (err) {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>SiteScope — AI Website Auditor</title>
        <meta name="description" content="Paste any URL. Get a full UX, Performance, Accessibility, SEO, Security & Content audit in seconds." />
      </Head>
      <div style={{ minHeight: '100vh', background: '#080b10', padding: '0 20px' }}>
        {/* Nav */}
        <nav style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          maxWidth: 900, margin: '0 auto', padding: '20px 0',
        }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#00d9ff' }}>
            ⟐ SiteScope
          </span>
          <a href="/history" style={{ color: '#888', fontSize: 13, textDecoration: 'none' }}>
            Audit History →
          </a>
        </nav>

        {/* Hero */}
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', paddingTop: 80 }}>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontSize: 48, fontWeight: 800,
            color: '#e0e0e0', lineHeight: 1.1, margin: '0 0 16px',
          }}>
            <span style={{ color: '#00d9ff' }}>SiteScope</span> — AI Website Auditor
          </h1>
          <p style={{ color: '#888', fontSize: 16, lineHeight: 1.6, margin: '0 0 40px', maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            Paste any URL. Get a full UX, Performance, Accessibility, SEO, Security & Content audit in seconds. No code access needed.
          </p>

          {/* URL Input */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, maxWidth: 600, margin: '0 auto' }}>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              disabled={loading}
              style={{
                flex: 1, padding: '16px 20px', background: '#0d1117', border: '2px solid #1a1f2e',
                borderRadius: 10, color: '#e0e0e0', fontSize: 16,
                fontFamily: "'JetBrains Mono', monospace", outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#00d9ff'}
              onBlur={(e) => e.target.style.borderColor = '#1a1f2e'}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '16px 28px', background: loading ? '#1a1f2e' : '#00d9ff',
                color: '#080b10', border: 'none', borderRadius: 10, cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700,
                transition: 'background 0.2s',
              }}
            >
              {loading ? 'Scanning...' : 'Run Audit'}
            </button>
          </form>

          {error && (
            <p style={{ color: '#ff4d6d', fontSize: 13, marginTop: 10 }}>{error}</p>
          )}

          {/* Category Chips */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24, flexWrap: 'wrap' }}>
            {categories.map((c) => (
              <span key={c.label} style={{
                background: '#0d1117', border: '1px solid #1a1f2e', borderRadius: 20,
                padding: '6px 16px', fontSize: 12, color: '#888', display: 'flex',
                alignItems: 'center', gap: 6,
              }}>
                {c.icon} {c.label}
              </span>
            ))}
          </div>
        </div>

        {/* Recent Audits */}
        {recentAudits.length > 0 && (
          <div style={{ maxWidth: 700, margin: '60px auto 40px' }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", color: '#888', fontSize: 14, marginBottom: 14, textTransform: 'uppercase', letterSpacing: 2 }}>
              Recent Audits
            </h3>
            {recentAudits.map((audit) => (
              <a
                key={audit.id}
                href={`/audit/${audit.id}`}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '14px 18px', background: '#0d1117', border: '1px solid #1a1f2e',
                  borderRadius: 8, marginBottom: 6, textDecoration: 'none',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#00d9ff44'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#1a1f2e'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
                  <span style={{ color: '#e0e0e0', fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 350 }}>
                    {audit.url}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
                  {audit.overall_score != null && (
                    <span style={{ fontSize: 14, fontWeight: 700, color: audit.overall_score >= 70 ? '#39ff14' : audit.overall_score >= 50 ? '#ffb800' : '#ff4d6d' }}>
                      {audit.overall_score}
                    </span>
                  )}
                  {audit.grade && (
                    <span style={{
                      background: gradeColor(audit.grade) + '22', color: gradeColor(audit.grade),
                      padding: '2px 10px', borderRadius: 4, fontSize: 13, fontWeight: 700,
                    }}>
                      {audit.grade}
                    </span>
                  )}
                  <span style={{ color: '#555', fontSize: 11 }}>
                    {new Date(audit.created_at).toLocaleDateString()}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
