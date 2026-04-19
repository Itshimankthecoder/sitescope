import { getAudit } from '../../../lib/store';

export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { id } = req.query;
  const audit = getAudit(id);

  if (!audit) return res.status(404).json({ error: 'Audit not found' });

  return res.status(200).json(audit);
}
