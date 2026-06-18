'use client';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

const initial = { name: '', email: '', destination: 'Ladakh High Passes', date: '', travelers: 1, notes: '' };

export default function BookingForm() {
  const [data, setData] = useState(initial);
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  function update(k, v) {
    setData((d) => ({ ...d, [k]: v }));
  }

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: 'loading', msg: 'Sending...' });
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).error || 'Failed');
      setStatus({ state: 'ok', msg: 'Trip request received — we will email you within 24h.' });
      setData(initial);
    } catch (err) {
      setStatus({ state: 'err', msg: err.message });
    }
  }

  return (
    <section id="booking" className="relative py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">plan your ride</span>
            <h2 className="section-title mt-3">
              Tell us where the <span className="gradient-text italic">wind</span> calls you.
            </h2>
            <p className="mt-6 text-sand/70">
              Drop your details and our route specialists will design a custom expedition with bike,
              guides, stays and gear — usually within 24 hours.
            </p>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass p-8 space-y-4"
          >
            <Field label="Full name">
              <input
                required
                value={data.name}
                onChange={(e) => update('name', e.target.value)}
                className="input"
                placeholder="Aarav Mehta"
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                value={data.email}
                onChange={(e) => update('email', e.target.value)}
                className="input"
                placeholder="you@example.com"
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Destination">
                <select
                  value={data.destination}
                  onChange={(e) => update('destination', e.target.value)}
                  className="input"
                >
                  <option>Ladakh High Passes</option>
                  <option>Coastal Vietnam</option>
                  <option>Iceland Ring Road</option>
                  <option>Atlas Mountains</option>
                </select>
              </Field>
              <Field label="Travelers">
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={data.travelers}
                  onChange={(e) => update('travelers', Number(e.target.value))}
                  className="input"
                />
              </Field>
            </div>
            <Field label="Preferred start date">
              <input
                type="date"
                value={data.date}
                onChange={(e) => update('date', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Notes">
              <textarea
                rows={3}
                value={data.notes}
                onChange={(e) => update('notes', e.target.value)}
                className="input"
                placeholder="Any preferences — riding experience, food, pace…"
              />
            </Field>

            <button
              type="submit"
              disabled={status.state === 'loading'}
              className="btn-primary w-full justify-center disabled:opacity-50"
            >
              {status.state === 'loading' ? 'Sending…' : 'Submit request'} <Send className="h-4 w-4" />
            </button>

            {status.state === 'ok' && (
              <p className="flex items-center gap-2 text-emerald-300 text-sm">
                <CheckCircle2 className="h-4 w-4" /> {status.msg}
              </p>
            )}
            {status.state === 'err' && (
              <p className="flex items-center gap-2 text-rose-300 text-sm">
                <AlertTriangle className="h-4 w-4" /> {status.msg}
              </p>
            )}
          </motion.form>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 0.7rem 1rem;
          color: #F5F5F5;
          outline: none;
          transition: border-color .2s, background .2s;
        }
        .input:focus {
          border-color: rgba(197,164,109,0.5);
          background: rgba(197,164,109,0.05);
        }
        option { background: #151515; color: #F5F5F5; }
      `}</style>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block text-sm">
      <span className="text-sand/70 mb-1 inline-block">{label}</span>
      {children}
    </label>
  );
}
