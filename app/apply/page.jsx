'use client';
import { useState } from 'react';
import Link from 'next/link';

const STEPS = [
  { id: 'personal',    label: 'About You' },
  { id: 'situation',   label: 'Your Situation' },
  { id: 'commitment',  label: 'Commitment' },
];

const EMPTY = {
  name: '', age: '', email: '', instagram: '',
  situation: '', goals: '', why: '',
  commitment: '', source: '',
};

export default function ApplyPage() {
  const [step, setStep]       = useState(0);
  const [form, setForm]       = useState(EMPTY);
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  function field(k, v) { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); }

  function validate() {
    const e = {};
    if (step === 0) {
      if (!form.name.trim())      e.name      = 'Required';
      if (!form.age.trim())       e.age       = 'Required';
      if (!form.email.trim())     e.email     = 'Required';
      if (!form.instagram.trim()) e.instagram = 'Required';
    }
    if (step === 1) {
      if (!form.situation.trim()) e.situation = 'Required';
      if (!form.goals.trim())     e.goals     = 'Required';
      if (!form.why.trim())       e.why       = 'Required';
    }
    if (step === 2) {
      if (!form.commitment)       e.commitment = 'Required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() { if (validate()) setStep(s => s + 1); }
  function back() { setStep(s => s - 1); }

  async function submit() {
    if (!validate()) return;
    setLoading(true);
    try {
      const r = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Failed');
      setDone(true);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setLoading(false);
    }
  }

  if (done) return (
    <div className="apply-page-wrap">
      <div className="apply-form-box apply-success">
        <div className="success-mark">✦</div>
        <h1 className="success-title">Application Received.</h1>
        <p className="success-sub">
          Thank you, {form.name.split(' ')[0]}. We've received your application and will
          review it carefully. If you're a good fit, we'll reach out via Instagram
          to schedule your orientation call.
        </p>
        <p className="success-sub" style={{ marginTop: 12, fontSize: 13 }}>
          Make sure you're following{' '}
          <a href="https://instagram.com/ryanvijray" target="_blank" rel="noreferrer"
             style={{ color: 'var(--gold)', borderBottom: '1px solid var(--gold-b)' }}>
            @ryanvijray
          </a>{' '}
          on Instagram so we can reach you.
        </p>
        <Link href="/" className="success-home">← Back to home</Link>
      </div>
    </div>
  );

  return (
    <div className="apply-page-wrap">
      {/* Header */}
      <div className="apply-header">
        <Link href="/" className="apply-back">← Synergy</Link>
        <div className="apply-header-title">Application</div>
        <div className="apply-steps-indicator">
          {STEPS.map((s, i) => (
            <div key={s.id} className={`apply-step-dot${i === step ? ' active' : i < step ? ' done' : ''}`}>
              <div className="step-dot-inner">{i < step ? '✓' : i + 1}</div>
              <span className="step-dot-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="apply-form-outer">
        <div className="apply-form-box">

          {/* ── STEP 0: Personal ── */}
          {step === 0 && (
            <>
              <div className="form-step-eyebrow">Step 01 of 03</div>
              <h2 className="form-step-title">Tell us about yourself.</h2>
              <p className="form-step-sub">Basic information so we know who we're speaking with.</p>

              <div className="form-grid-2">
                <Field label="Full Name" error={errors.name} required>
                  <input className="f-input" type="text" placeholder="Your full name"
                    value={form.name} onChange={e => field('name', e.target.value)} />
                </Field>
                <Field label="Age" error={errors.age} required>
                  <input className="f-input" type="number" placeholder="Your age"
                    value={form.age} onChange={e => field('age', e.target.value)} />
                </Field>
              </div>

              <Field label="Email Address" error={errors.email} required>
                <input className="f-input" type="email" placeholder="your@email.com"
                  value={form.email} onChange={e => field('email', e.target.value)} />
              </Field>

              <Field label="Instagram Handle" error={errors.instagram} required
                hint="We'll reach out here if you're accepted.">
                <input className="f-input" type="text" placeholder="@yourhandle"
                  value={form.instagram} onChange={e => field('instagram', e.target.value)} />
              </Field>
            </>
          )}

          {/* ── STEP 1: Situation ── */}
          {step === 1 && (
            <>
              <div className="form-step-eyebrow">Step 02 of 03</div>
              <h2 className="form-step-title">Where are you right now?</h2>
              <p className="form-step-sub">Be honest. The more detail you give, the better we can assess fit.</p>

              <Field label="Describe your current situation" error={errors.situation} required
                hint="What are you struggling with? What's holding you back?">
                <textarea className="f-textarea" rows={4}
                  placeholder="I've been struggling with..."
                  value={form.situation} onChange={e => field('situation', e.target.value)} />
              </Field>

              <Field label="What do you want to achieve?" error={errors.goals} required
                hint="Be specific. Physically, mentally, in life — what does success look like?">
                <textarea className="f-textarea" rows={4}
                  placeholder="In the next 90 days I want to..."
                  value={form.goals} onChange={e => field('goals', e.target.value)} />
              </Field>

              <Field label="Why Synergy, and why now?" error={errors.why} required>
                <textarea className="f-textarea" rows={3}
                  placeholder="What made you decide to apply today?"
                  value={form.why} onChange={e => field('why', e.target.value)} />
              </Field>
            </>
          )}

          {/* ── STEP 2: Commitment ── */}
          {step === 2 && (
            <>
              <div className="form-step-eyebrow">Step 03 of 03</div>
              <h2 className="form-step-title">Are you ready to commit?</h2>
              <p className="form-step-sub">
                Synergy requires full commitment. This is not a casual program.
              </p>

              <Field label="Can you commit fully to this process?" error={errors.commitment} required>
                <div className="f-radio-group">
                  {[
                    { val: 'yes',     label: 'Yes — I am fully ready and committed.' },
                    { val: 'almost',  label: 'Almost — I have some reservations but I\'m serious.' },
                    { val: 'unsure',  label: 'I\'m unsure — I want to learn more first.' },
                  ].map(opt => (
                    <label key={opt.val} className={`f-radio${form.commitment === opt.val ? ' selected' : ''}`}
                      onClick={() => field('commitment', opt.val)}>
                      <span className="f-radio-dot" />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </Field>

              <Field label="How did you hear about us?" hint="Optional">
                <select className="f-input f-select" value={form.source} onChange={e => field('source', e.target.value)}>
                  <option value="">Select one</option>
                  <option value="instagram">Instagram</option>
                  <option value="referral">Referred by someone</option>
                  <option value="tiktok">TikTok</option>
                  <option value="youtube">YouTube</option>
                  <option value="other">Other</option>
                </select>
              </Field>

              {errors.submit && (
                <p style={{ fontSize: 13, color: '#e05555', marginBottom: 16 }}>{errors.submit}</p>
              )}
            </>
          )}

          {/* ── Navigation ── */}
          <div className="form-nav">
            {step > 0 && (
              <button className="form-btn-back" onClick={back}>← Back</button>
            )}
            {step < 2 ? (
              <button className="form-btn-next" onClick={next}>
                Continue →
              </button>
            ) : (
              <button className="form-btn-submit" onClick={submit} disabled={loading}>
                {loading ? 'Submitting…' : 'Submit Application →'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, required, hint, children }) {
  return (
    <div className="f-group">
      <label className="f-label">
        {label}{required && <span className="f-required">*</span>}
      </label>
      {hint && <p className="f-hint">{hint}</p>}
      {children}
      {error && <p className="f-error">{error}</p>}
    </div>
  );
}
