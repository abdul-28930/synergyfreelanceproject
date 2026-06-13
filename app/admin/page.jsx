'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';

const STATUS_LABELS = { new: 'New', reviewed: 'Reviewed', accepted: 'Accepted', rejected: 'Rejected' };
const STATUS_COLORS = { new: '#c9a96e', reviewed: '#7a9fcf', accepted: '#5cb87a', rejected: '#c96e6e' };

export default function AdminPage() {
  const [view, setView]         = useState('login');
  const [pw, setPw]             = useState('');
  const [pwErr, setPwErr]       = useState('');
  const [session, setSession]   = useState('');
  const [apps, setApps]         = useState([]);
  const [loading, setLoading]   = useState(false);
  const [selected, setSelected] = useState(null); // full application detail
  const [detail, setDetail]     = useState(null); // full object
  const [filter, setFilter]     = useState('all');
  const [toast, setToast]       = useState({ msg: '', type: '', show: false });
  const timer = useRef(null);

  function showToast(msg, type = '') {
    setToast({ msg, type, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 3000);
  }

  async function login() {
    if (!pw.trim()) return;
    setLoading(true); setPwErr('');
    try {
      const r = await fetch(`/api/applications?password=${encodeURIComponent(pw)}`);
      if (r.status === 401) throw new Error('Incorrect password.');
      const d = await r.json();
      setSession(pw); setApps(d.applications || []);
      setView('dashboard'); setPw('');
    } catch (e) {
      setPwErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadApps(s = session) {
    try {
      const r = await fetch(`/api/applications?password=${encodeURIComponent(s)}`);
      const d = await r.json();
      setApps(d.applications || []);
    } catch {}
  }

  async function openDetail(id) {
    try {
      const r = await fetch(`/api/applications/${id}?password=${encodeURIComponent(session)}`);
      const d = await r.json();
      setDetail(d.application); setSelected(id);
    } catch {
      // fallback: find in meta
      setSelected(id);
    }
  }

  async function updateStatus(id, status) {
    try {
      await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: session, id, status }),
      });
      await loadApps();
      if (detail?.id === id) setDetail(d => ({ ...d, status }));
      showToast(`Status updated to "${STATUS_LABELS[status]}"`, 'success');
    } catch {
      showToast('Failed to update.', 'error');
    }
  }

  async function deleteApp(id) {
    if (!confirm('Delete this application? This cannot be undone.')) return;
    try {
      await fetch(`/api/applications?password=${encodeURIComponent(session)}&id=${id}`, { method: 'DELETE' });
      await loadApps();
      if (selected === id) { setSelected(null); setDetail(null); }
      showToast('Application deleted.');
    } catch {
      showToast('Failed to delete.', 'error');
    }
  }

  const filtered = filter === 'all' ? apps : apps.filter(a => a.status === filter);
  const counts   = apps.reduce((acc, a) => { acc[a.status] = (acc[a.status] || 0) + 1; return acc; }, {});

  function fmtDate(iso) {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  /* ── LOGIN ── */
  if (view === 'login') return (
    <div className="admin-pg">
      <div className="admin-login-center">
        <div className="admin-login-card">
          <div style={{ fontSize: 28, marginBottom: 16, textAlign: 'center' }}>✦</div>
          <h1 className="al-title">Admin Access</h1>
          <p className="al-sub">View and manage Synergy applications.</p>
          <input className="al-input" type="password" placeholder="Password"
            value={pw} onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && login()} autoFocus />
          <p className="al-error">{pwErr}</p>
          <button className="al-btn" onClick={login} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
          <Link href="/" className="al-back">← Back to site</Link>
        </div>
      </div>
      <Toast t={toast} />
    </div>
  );

  /* ── DASHBOARD ── */
  return (
    <div className="admin-pg">
      {/* Header */}
      <header className="adm-header">
        <div className="adm-header-left">
          <Link href="/" className="adm-brand">Synergy</Link>
          <span className="adm-tag">Admin</span>
        </div>
        <div className="adm-header-right">
          <span className="adm-count-badge">{apps.length} Applications</span>
          <button className="adm-sm-btn" onClick={() => loadApps()}>↻ Refresh</button>
          <button className="adm-sm-btn" onClick={() => { setSession(''); setView('login'); }}>Log out</button>
        </div>
      </header>

      <div className="adm-body">
        {/* Stats row */}
        <div className="adm-stats">
          {[
            { key: 'all',      label: 'Total',    count: apps.length },
            { key: 'new',      label: 'New',       count: counts.new || 0 },
            { key: 'reviewed', label: 'Reviewed',  count: counts.reviewed || 0 },
            { key: 'accepted', label: 'Accepted',  count: counts.accepted || 0 },
            { key: 'rejected', label: 'Rejected',  count: counts.rejected || 0 },
          ].map(s => (
            <button key={s.key} className={`adm-stat-btn${filter === s.key ? ' active' : ''}`}
              onClick={() => setFilter(s.key)}>
              <span className="adm-stat-num">{s.count}</span>
              <span className="adm-stat-label">{s.label}</span>
            </button>
          ))}
        </div>

        <div className="adm-main">
          {/* Application list */}
          <div className="adm-list-wrap">
            <div className="adm-list-header">
              <span className="adm-list-title">
                {filter === 'all' ? 'All Applications' : STATUS_LABELS[filter]}
              </span>
              <span className="adm-list-count">{filtered.length}</span>
            </div>

            {filtered.length === 0 ? (
              <div className="adm-empty">No applications {filter !== 'all' ? `with status "${STATUS_LABELS[filter]}"` : 'yet'}.</div>
            ) : (
              <div className="adm-list">
                {filtered.map(a => (
                  <div key={a.id}
                    className={`adm-row${selected === a.id ? ' selected' : ''}`}
                    onClick={() => openDetail(a.id)}>
                    <div className="adm-row-main">
                      <div className="adm-row-name">{a.name}</div>
                      <div className="adm-row-meta">
                        <span className="adm-row-ig">{a.instagram || '—'}</span>
                        <span className="adm-row-email">{a.email}</span>
                      </div>
                    </div>
                    <div className="adm-row-right">
                      <span className="adm-status-pill" style={{ color: STATUS_COLORS[a.status], borderColor: STATUS_COLORS[a.status] + '44', background: STATUS_COLORS[a.status] + '14' }}>
                        {STATUS_LABELS[a.status]}
                      </span>
                      <span className="adm-row-date">{fmtDate(a.submittedAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Detail panel */}
          <div className={`adm-detail-wrap${selected ? ' open' : ''}`}>
            {selected && (
              detail ? (
                <DetailPanel
                  app={detail}
                  onClose={() => { setSelected(null); setDetail(null); }}
                  onStatus={updateStatus}
                  onDelete={deleteApp}
                  fmtDate={fmtDate}
                  STATUS_LABELS={STATUS_LABELS}
                  STATUS_COLORS={STATUS_COLORS}
                />
              ) : (
                <DetailFallback
                  app={apps.find(a => a.id === selected)}
                  onClose={() => setSelected(null)}
                  onStatus={updateStatus}
                  onDelete={deleteApp}
                  fmtDate={fmtDate}
                  STATUS_LABELS={STATUS_LABELS}
                  STATUS_COLORS={STATUS_COLORS}
                  session={session}
                />
              )
            )}
            {!selected && (
              <div className="adm-detail-empty">
                <p>Select an application to view details.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Toast t={toast} />
    </div>
  );
}

function DetailPanel({ app, onClose, onStatus, onDelete, fmtDate, STATUS_LABELS, STATUS_COLORS }) {
  return (
    <div className="adm-detail">
      <div className="adm-detail-header">
        <div>
          <div className="adm-detail-name">{app.name}</div>
          <div className="adm-detail-sub">{app.email} · {app.instagram}</div>
        </div>
        <button className="adm-close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="adm-detail-meta-row">
        <span>Age: <strong>{app.age || '—'}</strong></span>
        <span>Source: <strong>{app.source || '—'}</strong></span>
        <span>Submitted: <strong>{fmtDate(app.submittedAt)}</strong></span>
      </div>

      <div className="adm-detail-body">
        <QA label="Current situation" val={app.situation} />
        <QA label="Goals" val={app.goals} />
        <QA label="Why Synergy" val={app.why} />
        <QA label="Commitment" val={app.commitment} />
      </div>

      <div className="adm-detail-actions">
        <div className="adm-status-row">
          <span className="adm-actions-label">Update status:</span>
          <div className="adm-status-btns">
            {Object.entries(STATUS_LABELS).map(([key, label]) => (
              <button key={key}
                className={`adm-status-btn${app.status === key ? ' active' : ''}`}
                style={app.status === key ? { color: STATUS_COLORS[key], borderColor: STATUS_COLORS[key] + '55', background: STATUS_COLORS[key] + '16' } : {}}
                onClick={() => onStatus(app.id, key)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <button className="adm-delete-btn" onClick={() => onDelete(app.id)}>
          Delete Application
        </button>
      </div>
    </div>
  );
}

function DetailFallback({ app, onClose, onStatus, onDelete, fmtDate, STATUS_LABELS, STATUS_COLORS, session }) {
  const [full, setFull] = useState(null);

  useState(() => {
    if (!app) return;
    fetch(`/api/applications/${app.id}?password=${encodeURIComponent(session)}`)
      .then(r => r.json()).then(d => d.application && setFull(d.application))
      .catch(() => {});
  });

  const data = full || app;
  if (!data) return null;

  return (
    <DetailPanel app={data} onClose={onClose} onStatus={onStatus}
      onDelete={onDelete} fmtDate={fmtDate}
      STATUS_LABELS={STATUS_LABELS} STATUS_COLORS={STATUS_COLORS} />
  );
}

function QA({ label, val }) {
  if (!val) return null;
  return (
    <div className="adm-qa">
      <div className="adm-qa-label">{label}</div>
      <p className="adm-qa-val">{val}</p>
    </div>
  );
}

function Toast({ t }) {
  return (
    <div className={`syn-toast${t.show ? ' show' : ''}${t.type ? ` ${t.type}` : ''}`}>{t.msg}</div>
  );
}
