import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DB_PATH = path.join(process.cwd(), 'audits.json');

function readDb() {
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    return { audits: [] };
  }
}

function writeDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

export function createAudit({ url, html_snapshot }) {
  const db = readDb();
  const audit = {
    id: crypto.randomUUID(),
    url,
    html_snapshot,
    status: 'pending',
    created_at: new Date().toISOString(),
    overall_score: null,
    grade: null,
    verdict: null,
    summary: null,
    scores: null,
    sections: null,
    top_priorities: null,
  };
  db.audits.push(audit);
  writeDb(db);
  return audit;
}

export function getAudit(id) {
  const db = readDb();
  return db.audits.find((a) => a.id === id) || null;
}

export function updateAudit(id, fields) {
  const db = readDb();
  const idx = db.audits.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  db.audits[idx] = { ...db.audits[idx], ...fields };
  writeDb(db);
  return db.audits[idx];
}

export function listAudits() {
  const db = readDb();
  return [...db.audits].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}
