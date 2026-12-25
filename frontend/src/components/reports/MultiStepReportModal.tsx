import React, { useState } from 'react';
import { X, ArrowLeft, ArrowRight, CheckCircle2, MapPin, Upload, Crosshair } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../api/client';
import type { SeverityType } from '../../types';
import { useDialogAccessibility } from '../../hooks/useDialogAccessibility';
import { BioButton } from '../ui/BioButton';

interface MultiStepReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STEPS = ['Threat', 'Location', 'Evidence', 'Review'];

const INPUT_CLASS =
  'w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-3.5 py-2.5 text-base sm:text-sm text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0';

export const MultiStepReportModal: React.FC<MultiStepReportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<SeverityType>('medium');
  const [location, setLocation] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleUseCurrentGps = () => {
    setErrorMsg(null);
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by this browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
        setLocating(false);
        toast.success('GPS coordinates filled.');
      },
      () => {
        setLocating(false);
        setErrorMsg('Unable to read GPS location. Allow permission or enter coordinates manually.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const dialogRef = useDialogAccessibility(isOpen, onClose);

  if (!isOpen) return null;

  const reset = () => {
    setStep(0);
    setTitle('');
    setDescription('');
    setSeverity('medium');
    setLocation('');
    setLatitude('');
    setLongitude('');
    setFile(null);
    setErrorMsg(null);
  };

  const validateCoordinates = (): string | null => {
    if (latitude.trim() !== '') {
      const lat = Number(latitude);
      if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
        return 'Latitude must be a number between -90 and 90.';
      }
    }
    if (longitude.trim() !== '') {
      const lng = Number(longitude);
      if (!Number.isFinite(lng) || lng < -180 || lng > 180) {
        return 'Longitude must be a number between -180 and 180.';
      }
    }
    return null;
  };

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 0 && !title.trim()) {
      setErrorMsg('Please enter an incident title before continuing.');
      return;
    }
    if (step === 1) {
      if (!location.trim()) {
        setErrorMsg('Please provide a location name.');
        return;
      }
      const coordErr = validateCoordinates();
      if (coordErr) {
        setErrorMsg(coordErr);
        return;
      }
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const handleSubmit = async () => {
    setErrorMsg(null);
    const coordErr = validateCoordinates();
    if (coordErr) {
      setErrorMsg(coordErr);
      return;
    }
    if (!title.trim() || !location.trim()) {
      setErrorMsg('Incident title and location are required.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        severity,
        latitude: latitude.trim() ? Number(latitude) : null,
        longitude: longitude.trim() ? Number(longitude) : null,
      };
      if (file) {
        const fd = new FormData();
        Object.entries(payload).forEach(([k, v]) => {
          if (v !== null && v !== '') fd.append(k, String(v));
        });
        fd.append('file', file);
        await api.post('/api/reports/with-image', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/api/reports', payload);
      }
      toast.success('Field report submitted successfully.');
      reset();
      onClose();
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      const detail = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail;
      if (status === 401) {
        setErrorMsg('Please sign in before submitting a report.');
      } else if (status === 429) {
        setErrorMsg('Too many submissions. Please wait a moment and try again.');
      } else if (typeof detail === 'string') {
        setErrorMsg(detail);
      } else {
        setErrorMsg('Could not reach the backend server. Check your connection and try again.');
      }
      toast.error('Report submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1419]/45 p-4 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-modal-title"
        tabIndex={-1}
        className="bio-glass-strong relative w-full max-w-lg rounded-md p-6 sm:p-7 animate-page-enter focus:outline-none"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 id="report-modal-title" className="font-display text-xl font-semibold text-ink-primary">
              Submit incident report
            </h2>
            <p className="font-mono-data text-xs text-[#0d6e4f]">
              Step {step + 1} of {STEPS.length} · {STEPS[step]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report modal"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-secondary hover:bg-[#f5f6f5] hover:text-ink-primary cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step progress bar */}
        <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden="true">
          {STEPS.map((label, i) => (
            <div
              key={label}
              className={`h-1 rounded-full transition-colors ${
                i <= step ? 'bg-gradient-to-r from-[#0d6e4f] to-[#285463]' : 'bg-[#0d6e4f]/10'
              }`}
            />
          ))}
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-[#b42318]/40 bg-[#f7e7e4] px-3.5 py-2.5 text-xs text-[#8c2718]"
          >
            {errorMsg}
          </div>
        )}

        <div className="mt-6 space-y-4">
          {step === 0 && (
            <>
              <div>
                <label htmlFor="report-title" className="mb-1.5 block text-xs text-ink-secondary">
                  Incident title <span className="text-[#b42318]">*</span>
                </label>
                <input
                  id="report-title"
                  type="text"
                  maxLength={140}
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Illegal cutting near northern creek"
                  className={INPUT_CLASS}
                />
              </div>
              <fieldset>
                <legend className="mb-1.5 block text-xs text-ink-secondary">Severity level</legend>
                <div className="grid grid-cols-4 gap-2">
                  {(['low', 'medium', 'high', 'critical'] as SeverityType[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={severity === s}
                      onClick={() => setSeverity(s)}
                      className={`min-h-[40px] rounded-xl border px-2 py-2 text-xs font-medium capitalize cursor-pointer transition-colors ${
                        severity === s
                          ? 'border-[#0d6e4f] bg-[#0d6e4f]/12 text-[#0f1419]'
                          : 'border-[#0f1419]/14 bg-input-bg/70 text-ink-secondary hover:border-[#0f1419]/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="report-description" className="mb-1.5 block text-xs text-ink-secondary">
                  Observation details
                </label>
                <textarea
                  id="report-description"
                  rows={3}
                  maxLength={2000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe visible canopy impact, tide state, or pollution..."
                  className={INPUT_CLASS}
                />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div>
                <label htmlFor="report-location" className="mb-1.5 block text-xs text-ink-secondary">
                  Location name <span className="text-[#b42318]">*</span>
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0d6e4f]" />
                  <input
                    id="report-location"
                    type="text"
                    maxLength={160}
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Sundarbans Sector B4"
                    className={`${INPUT_CLASS} pl-9`}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-[#6c7773]">
                  Coordinates (WGS 84)
                </span>
                <button
                  type="button"
                  disabled={locating}
                  onClick={handleUseCurrentGps}
                  className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#0f1419]/24 bg-[#ffffff] px-2.5 py-1 text-xs font-medium text-[#0f1419] hover:border-[#0d6e4f] hover:text-[#0d6e4f] disabled:opacity-50 cursor-pointer rounded-md"
                >
                  <Crosshair className="h-3.5 w-3.5" />
                  {locating ? 'Locating…' : 'Use my GPS'}
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="report-lat" className="mb-1.5 block text-xs text-ink-secondary">
                    Latitude (optional, -90 to 90)
                  </label>
                  <input
                    id="report-lat"
                    type="number"
                    step="any"
                    min={-90}
                    max={90}
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    placeholder="21.9497"
                    className={`${INPUT_CLASS} font-mono-data`}
                  />
                </div>
                <div>
                  <label htmlFor="report-lng" className="mb-1.5 block text-xs text-ink-secondary">
                    Longitude (optional, -180 to 180)
                  </label>
                  <input
                    id="report-lng"
                    type="number"
                    step="any"
                    min={-180}
                    max={180}
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    placeholder="89.1833"
                    className={`${INPUT_CLASS} font-mono-data`}
                  />
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <div className="rounded-md border border-dashed border-[#0f1419]/24 bg-input-bg/70 p-6 text-center">
              <Upload className="mx-auto mb-3 h-8 w-8 text-[#0d6e4f]" />
              <p className="text-sm font-medium text-ink-primary break-all">
                {file ? file.name : 'Attach photographic evidence (optional)'}
              </p>
              <p className="mt-1 text-xs text-ink-muted">JPEG, PNG, WebP, or GIF up to 10 MB</p>
              <label
                htmlFor="report-file-upload"
                className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-[#0f1419]/24 bg-[#0d6e4f]/8 px-4 py-2 text-xs font-medium text-[#0d6e4f] hover:bg-[#0d6e4f]/12 focus-within:outline-2 focus-within:outline-[#0d6e4f]"
              >
                Choose Image
                <input
                  id="report-file-upload"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const selected = e.target.files?.[0] || null;
                    if (selected && selected.size > 10 * 1024 * 1024) {
                      setErrorMsg('Image exceeds the 10 MB limit.');
                      return;
                    }
                    setErrorMsg(null);
                    setFile(selected);
                  }}
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-2.5 rounded-md border border-[#0f1419]/16 bg-input-bg/80 p-4 text-sm">
              <p className="font-semibold text-ink-primary break-words">
                {title || 'Untitled observation'}
              </p>
              <p className="text-xs text-ink-secondary break-words">
                {description || 'No description provided.'}
              </p>
              <div className="pt-2 flex flex-wrap gap-3 font-mono-data text-xs text-[#0d6e4f]">
                <span>Severity: {severity}</span>
                <span>Location: {location || 'Unspecified'}</span>
                {file && <span className="break-all">Photo: {file.name}</span>}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <BioButton
            variant="secondary"
            size="sm"
            disabled={step === 0}
            onClick={() => {
              setErrorMsg(null);
              setStep((s) => Math.max(0, s - 1));
            }}
            leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
          >
            Back
          </BioButton>
          {step < STEPS.length - 1 ? (
            <BioButton
              size="sm"
              onClick={handleNext}
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Continue
            </BioButton>
          ) : (
            <BioButton
              size="sm"
              disabled={submitting || !title.trim() || !location.trim()}
              onClick={handleSubmit}
              leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
            >
              {submitting ? 'Submitting...' : 'Submit Report'}
            </BioButton>
          )}
        </div>
      </div>
    </div>
  );
};
