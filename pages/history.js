import { useState, useEffect } from 'react';
import Head from 'next/head';

const gradeColor = (g) => {
  if (g === 'A') return '#39ff14';
  if (g === 'B') return '#39ff14';
  if (g === 'C') return '#ffb800';
  if (g === 'D') return '#ff4d6d';
  return '#ff4d6d';
};

export default function History() {
  const [audits, setAudits] = useState([]);
  const [gradeFilter, setGradeFilter] = useState('');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    fetchAudits();
  }, []);

  async function fetchAudits() {
    try {
      const res = await fetch('/api/audits');
      const data = await res.json();
      setAudits(data);
    } catch (err) {
      console.error('Failed to fetch audits:', err);
    }
  }

  const filtered = audits
    .filter((a) => a.status === 'done')
    .filter((a) => !gradeFilter || a.grade === gradeFilter);

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'score') return (b.overall_score || 0) - (a.overall_score || 0);
    return new Date(b.created_at) - new Date(a.created_at);
  });

  const grades = ['A', 'B', 'C', 'D', 'F'];

  return (
    <>
      <Head>
        <title>Audit History — SiteScope</title>
      </Head>
      <div style={{ minHeight: '100vh', background: '#080b10', padding: '20px' }}>
        <nav style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          maxWidth: 900, margin: '0 auto', padding: '0 0 30px',
        }}>
          <a href="/" style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#00d9ff', textDecoration: 'none' }}>
            ⟐ SiteScope
          </a>
        </nav>

        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, color: '#e0e0e0', marginBottom: 24 }}>
            Audit History
          </h1>

          {/* Filters */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ color: '#888', fontSize: 13 }}>Filter by grade:</span>
            <button
              onClick={() => setGradeFilter('')}
              style={{
                padding: '4px 14px', borderRadius: 6, border: '1px solid',
                borderColor: !gradeFilter ? '#00d9ff' : '#1a1f2e',
                background: !gradeFilter ? '#00d9ff22' : 'transparent',
                color: !gradeFilter ? '#00d9ff' : '#888',
                cursor: 'pointer', fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
              }}
            >All</button>
            {grades.map((g) => (
              <button
                key={g}
                onClick={() => setGradeFilter(g)}
                style={{
                  padding: '4px 14px', borderRadius: 6, border: '1px solid',
                  borderColor: gradeFilter === g ? gradeColor(g) : '#1a1f2e',
                  background: gradeFilter === g ? gradeColor(g) + '22' : 'transparent',
                  color: gradeFilter === g ? gradeColor(g) : '#888',
                  cursor: 'pointer', fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
                }}
              >{g}</button>
            ))}

            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ color: '#888', fontSize: 13 }}>Sort:</span>
              <button
                onClick={() => setSortBy('date')}
                style={{
                  padding: '4px 14px', borderRadius: 6, border: '1px solid',
                  borderColor: sortBy === 'date' ? '#00d9ff' : '#1a1f2e',
                  background: sortBy === 'date' ? '#00d9ff22' : 'transparent',
                  color: sortBy === 'date' ? '#00d9ff' : '#888',
                  cursor: 'pointer', fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
                }}
              >Date</button>
              <button
                onClick={() => setSortBy('score')}
                style={{
                  padding: '4px 14px', borderRadius: 6, border: '1px solid',
                  borderColor: sortBy === 'score' ? '#00d9ff' : '#1a1f2e',
                  background: sortBy === 'score' ? '#00d9ff22' : 'transparent',
                  color: sortBy === 'score' ? '#00d9ff' : '#888',
                  cursor: 'pointer', fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
                }}
              >Score</button>
            </div>
          </div>

          {/* Table */}
          {sorted.length === 0 ? (
            <p style={{ color: '#555', textAlign: 'center', padding: 40, fontSize: 14 }}>
              No audits found. <a href="/" style={{ color: '#00d9ff' }}>Run your first audit →</a>
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #1a1f2e' }}>
                    <th style={{ textAlign: 'left', padding: '10px 12px', color: '#555', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>URL</th>
                    <th style={{ textAlign: 'center', padding: '10px 12px', color: '#555', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Score</th>
                    <th style={{ textAlign: 'center', padding: '10px 12px', color: '#555', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Grade</th>
                    <th style={{ textAlign: 'center', padding: '10px 12px', color: '#555', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Date</th>
                    <th style={{ textAlign: 'center', padding: '10px 12px', color: '#555', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((a) => (
                    <tr key={a.id} style={{ borderBottom: '1px solid #1a1f2e11' }}>
                      <td style={{ padding: '12px', color: '#e0e0e0', maxWidth: 350, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {a.url}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', fontWeight: 700, color: a.overall_score >= 70 ? '#39ff14' : a.overall_score >= 50 ? '#ffb800' : '#ff4d6d' }}>
                        {a.overall_score ?? '—'}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        {a.grade ? (
                          <span style={{
                            background: gradeColor(a.grade) + '22', color: gradeColor(a.grade),
                            padding: '2px 10px', borderRadius: 4, fontWeight: 700, fontSize: 13,
                          }}>{a.grade}</span>
                        ) : '—'}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', color: '#888', fontSize: 12 }}>
                        {new Date(a.created_at).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <a href={`/audit/${a.id}`} style={{
                          padding: '6px 16px', background: '#00d9ff22', border: '1px solid #00d9ff44',
                          borderRadius: 6, color: '#00d9ff', fontSize: 12, textDecoration: 'none',
                        }}>View</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
