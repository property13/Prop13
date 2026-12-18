import { useEffect, useRef, useState } from 'react';
import './PropertyEnquiry.css';

const endpoint = '/api/property-enquiry';

const COUNTRY_CODES = [
  {
    code: '+91',
    label: '+91 (IN)',
    maxLength: 10,
    regex: /^[6-9]\d{9}$/,
    placeholder: 'Enter 10-digit mobile number',
    errorMsg: 'Enter a valid 10-digit Indian mobile number.',
  },
  {
    code: '+971',
    label: '+971 (AE)',
    maxLength: 9,
    regex: /^5\d{8}$/,
    placeholder: 'Enter 9-digit Dubai mobile number',
    errorMsg: 'Enter a valid 9-digit Dubai (+971) mobile number.',
  },
];

export function usePropertyAccess() {
  const [access, setAccess] = useState({ granted: false });

  useEffect(() => {
    const controller = new AbortController();
    async function restoreAccess() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal, cache: 'no-store' });
        const data = response.ok ? await response.json() : null;
        if (!controller.signal.aborted && data?.granted === true) setAccess({ granted: true });
      } catch {
        // An unavailable server leaves listings locked.
      }
    }
    void restoreAccess();
    return () => controller.abort();
  }, []);

  return [access, () => setAccess({ granted: true })];
}

export default function PropertyEnquiry({ onClose, onSaved, onExplore, image, projectId, projectTitle }) {
  const dialog = useRef(null);
  const submitting = useRef(false);
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const selectedCountry =
    COUNTRY_CODES.find((item) => item.code === countryCode) || COUNTRY_CODES[0];

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (saved) dialog.current.querySelector('.pg-enquiry-primary')?.focus();
  }, [saved]);

  function handleCountryChange(event) {
    const nextCode = event.target.value;
    const nextConfig = COUNTRY_CODES.find((item) => item.code === nextCode) || COUNTRY_CODES[0];
    setCountryCode(nextCode);
    setPhone((prev) => prev.replace(/\D/g, '').slice(0, nextConfig.maxLength));
    setError('');
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    if (!selectedCountry.regex.test(phone)) {
      setError(selectedCountry.errorMsg);
      return;
    }
    if (!consent) {
      setError('Confirm that Property Gallery can contact you about this enquiry.');
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError('');
    try {
      const fullPhone = `${selectedCountry.code}${phone}`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: fullPhone,
          countryCode: selectedCountry.code,
          nationalNumber: phone,
          consent,
          projectId,
          projectTitle,
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (response.status === 400) {
        const result = await response.json();
        const messages = {
          invalid_phone: selectedCountry.errorMsg,
          consent_required: 'Confirm that Property Gallery can contact you about this enquiry.',
          invalid_project: 'Reopen the property and try submitting your enquiry again.',
        };
        if (Object.hasOwn(messages, result?.code)) {
          setError(messages[result.code]);
          return;
        }
      }
      if (!response.ok) throw new Error('Enquiry was not accepted');
      const result = await response.json();
      if (result?.granted !== true) throw new Error('Enquiry was not accepted');
      setSaved(true);
      onSaved();
    } catch {
      setError('We couldn’t save your enquiry. Please try again.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <dialog ref={dialog} className="pg-enquiry" aria-labelledby="pg-enquiry-title"
      onCancel={(event) => { event.preventDefault(); if (!submitting.current) onClose(); }}>
      <div className="pg-enquiry-image" style={image ? { backgroundImage: `linear-gradient(170deg, #0009, transparent 65%), url("${image}")` } : { background: '#171717' }}>
        <span>Property<br />Gallery</span>
        <button className="pg-enquiry-close" type="button" aria-label="Close enquiry" onClick={onClose} disabled={busy}>×</button>
      </div>
      <div className="pg-enquiry-body">
        <h2 id="pg-enquiry-title" aria-live="polite">{saved ? 'Thank You!' : 'Find Your Next Home'}</h2>
        {saved ? (
          <>
            <p>We’ve received your enquiry. A Property Gallery advisor will contact you soon.</p>
            <button className="pg-enquiry-primary" type="button" onClick={onExplore}>View Property Details</button>
          </>
        ) : (
          <form onSubmit={submit}>
            <p>Share your number for a callback about {projectTitle}.</p>
            <label htmlFor="pg-enquiry-phone">Mobile number</label>
            <div className="pg-enquiry-phone">
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={handleCountryChange}
                disabled={busy}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'inherit',
                  font: 'inherit',
                  fontWeight: 600,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {COUNTRY_CODES.map((item) => (
                  <option key={item.code} value={item.code} style={{ color: '#111827', background: '#ffffff' }}>
                    {item.label}
                  </option>
                ))}
              </select>
              <input id="pg-enquiry-phone" type="tel" autoComplete="tel-national" inputMode="numeric"
                value={phone} placeholder={selectedCountry.placeholder} required disabled={busy}
                onChange={(event) => setPhone(event.target.value.replace(/\D/g, '').slice(0, selectedCountry.maxLength))} />
            </div>
            <label className="pg-enquiry-consent">
              <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required disabled={busy} />
              <span>I agree to be contacted by Property Gallery about this enquiry.</span>
            </label>
            {error && <p role="alert" className="pg-enquiry-error">{error}</p>}
            <button className="pg-enquiry-primary" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Submit Enquiry'}</button>
          </form>
        )}
      </div>
    </dialog>
  );
}
