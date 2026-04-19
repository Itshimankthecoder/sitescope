import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import AuditLoadingScreen from '../../components/AuditLoadingScreen';
import ScoreCircle from '../../components/ScoreCircle';
import MiniScoreGrid from '../../components/MiniScoreGrid';
import PriorityList from '../../components/PriorityList';
import SectionAccordion from '../../components/SectionAccordion';

const gradeColor = (g) => {
  if (g === 'A') return '#39ff14';
  if (g === 'B') return '#39ff14';
  if (g === 'C') return '#ffb800';
  if (g === 'D') return '#ff4d6d';
  return '#ff4d6d';
};

export default function AuditPage() {
  const router = useRouter();
  const { id } = router.query;
  const [audit, setAudit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;

    let interval;
    async function poll() {
      try {
        const res = await fetch(`/api/audit-status/${id}`);
        const data = await res.json();
        if (data.status === 'done') {
          clearInterval(interval);
          setAudit(data);
          setLoading(false);
        }
      } catch (err) {
        console.error('Poll error:', err);
      }
    }

    poll();
    interval = setInterval(poll, 2000);
    return () => clearInterval(interval);
  }, [id]);

  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) return <AuditLoadingScreen />;
  if (!audit) return <div style={{ padding: 40, textAlign: 'center', color: '#888' }}>Audit not found.</div>;

  const sections = Array.isArray(audit.sections) ? audit.sections : [];

  return (
    <>
      <Head>
        <title>SiteScope Audit — {audit.url}</title>
        <style>{`
          @media print {
            .no-print { display: none !important; }
            .section-findings { display: block !important; }
            body { background: #fff !important; color: #111 !important; margin: 0; }
            .print-root { background: #fff !important; padding: 0 !important; }
            .print-root * {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .print-card {
              background: #f5f5f5 !important;
              border: 1px solid #ddd !important;
              border-radius: 8px;
              break-inside: avoid;
            }
            .print-urlbar {
              background: #f0f0f0 !important;
              border: 1px solid #ccc !important;
            }
            @page {
              margin: 1.5cm;
            }
          }
        `}</style>
      </Head>
      <div className="print-root" style={{ minHeight: '100vh', background: '#080b10', padding: '20px' }}>
        {/* Nav */}
        <nav className="no-print" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          maxWidth: 900, margin: '0 auto', padding: '0 0 20px',
        }}>
          <a href="/" style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#00d9ff', textDecoration: 'none' }}>
            ⟐ SiteScope
          </a>
          <a href="/history" style={{ color: '#888', fontSize: 13, textDecoration: 'none' }}>
            Audit History →
          </a>
        </nav>

        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* URL bar */}
          <div className="print-urlbar" style={{
            background: '#0d1117', border: '1px solid #1a1f2e', borderRadius: 10,
            padding: '12px 20px', marginBottom: 30, display: 'flex',
            alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10,
          }}>
            <span style={{ color: '#888', fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {audit.url}
            </span>
            <span style={{ color: '#555', fontSize: 11 }}>
              {new Date(audit.created_at).toLocaleString()}
            </span>
          </div>

          {/* Score Header */}
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <ScoreCircle score={audit.overall_score || 0} size={180} />
            <div style={{ marginTop: 16 }}>
              <span style={{
                fontSize: 48, fontWeight: 800, fontFamily: "'Syne', sans-serif",
                color: gradeColor(audit.grade),
                background: gradeColor(audit.grade) + '15',
                padding: '4px 24px', borderRadius: 10,
              }}>
                {audit.grade}
              </span>
            </div>
            {audit.verdict && (
              <p style={{ color: '#aaa', fontSize: 16, marginTop: 12, fontFamily: "'Syne', sans-serif", fontWeight: 600 }}>
                {audit.verdict}
              </p>
            )}
          </div>

          {/* Mini Score Grid */}
          <MiniScoreGrid scores={audit.scores} />

          {/* Summary */}
          {audit.summary && (
            <div style={{
              background: '#0d1117', border: '1px solid #1a1f2e', borderRadius: 10,
              padding: '20px 24px', marginTop: 24,
            }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", color: '#00d9ff', fontSize: 16, margin: '0 0 10px' }}>
                Summary
              </h3>
              <p style={{ color: '#bbb', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                {audit.summary}
              </p>
            </div>
          )}

          {/* Top Priorities */}
          <PriorityList priorities={audit.top_priorities} />

          {/* Sections */}
          <div style={{ marginTop: 30 }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", color: '#888', fontSize: 14, marginBottom: 14, textTransform: 'uppercase', letterSpacing: 2 }}>
              Detailed Findings
            </h3>
            {sections.map((section, i) => (
              <SectionAccordion key={i} section={section} />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="no-print" style={{
            display: 'flex', gap: 12, marginTop: 30, paddingBottom: 60, flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            <button
              onClick={handleShare}
              style={{
                padding: '12px 24px', background: '#0d1117', border: '1px solid #00d9ff',
                borderRadius: 8, color: '#00d9ff', cursor: 'pointer',
                fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
              }}
            >
              {copied ? '✓ Copied!' : '🔗 Share Audit'}
            </button>
            <button
              onClick={() => window.print()}
              style={{
                padding: '12px 24px', background: '#0d1117', border: '1px solid #39ff14',
                borderRadius: 8, color: '#39ff14', cursor: 'pointer',
                fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
              }}
            >
              📄 Save as PDF
            </button>
            <a
              href="/"
              style={{
                padding: '12px 24px', background: '#00d9ff', border: 'none',
                borderRadius: 8, color: '#080b10', textDecoration: 'none',
                fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700,
              }}
            >
              Run New Audit
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
