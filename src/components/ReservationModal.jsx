import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  PartyPopper,
  Users,
  X,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/laDelicheData';

export default function ReservationModal({
  isOpen,
  onClose,
  initialMode = 'table',
  onOpenPrivacy,
}) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-08');
  const [timeSlot, setTimeSlot] = useState('07:30 PM');
  const [guests, setGuests] = useState(initialMode === 'event' ? '30' : '4');
  const [occasion, setOccasion] = useState(
    initialMode === 'event' ? 'Birthday Celebration' : 'Evening Dinner'
  );
  const [consent, setConsent] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setGuests(nextMode === 'event' ? '30' : '4');
    setOccasion(nextMode === 'event' ? 'Birthday Celebration' : 'Evening Dinner');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1A18]/50 backdrop-blur-md p-4 overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-modal-title"
        className="glass-panel-warm relative w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-[0_28px_80px_rgba(29,26,24,0.22)] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close reservation modal"
          className="cursor-pointer absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#1D1A18]/15 bg-white text-[#524A44] transition hover:border-[#FF6B2B] hover:text-[#FF6B2B]"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-5 text-center space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#38C172]/40 bg-[#DCFCE7] text-[#1B7A43]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF6B2B] font-semibold">
                Reservation Prepared
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#1D1A18] mt-1">
                We Look Forward to Hosting You
              </h3>
              <p className="mt-2 text-sm text-[#524A44]">
                {mode === 'event' ? 'Private Lounge Inquiry' : 'Table Reservation'} prepared for{' '}
                <span className="text-[#1D1A18] font-semibold">{name || 'Guest'}</span> ({guests}{' '}
                guests) on <span className="text-[#1D1A18] font-semibold">{date}</span> at{' '}
                <span className="text-[#1D1A18] font-semibold">{timeSlot}</span>.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1D1A18]/10 bg-[#FFFBF5] p-4 text-left text-xs text-[#524A44] space-y-1.5">
              <div className="flex justify-between">
                <span>Venue</span>
                <span className="text-[#1D1A18] font-medium">Lá Deliché, Rajendar Nagar</span>
              </div>
              <div className="flex justify-between">
                <span>Occasion</span>
                <span className="text-[#1D1A18] font-medium">{occasion}</span>
              </div>
              <div className="flex justify-between">
                <span>Contact</span>
                <span className="text-[#1D1A18] font-medium">{phone || 'At reception'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="https://www.zomato.com/ncr/la-deliche-3-rajendar-nagar-ghaziabad"
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full border border-[#FF6B2B]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FF6B2B] hover:bg-[#FFF3E6] transition"
              >
                Open Zomato Listing
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="cursor-pointer flex-1 rounded-full bg-[#C2410C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1D1A18] transition"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#22B567] font-semibold">
              {RESTAURANT_INFO.neighborhood}
            </p>
            <h3
              id="reservation-modal-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1A18] mt-1"
            >
              Reserve Your Table
            </h3>
            <p className="text-xs text-[#524A44] mt-1">
              Open daily {RESTAURANT_INFO.hours} • {RESTAURANT_INFO.landmark}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2 rounded-full border border-[#1D1A18]/10 bg-[#FFF3E6] p-1">
              <button
                type="button"
                onClick={() => handleModeSwitch('table')}
                className={`cursor-pointer rounded-full py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  mode === 'table'
                    ? 'bg-[#C2410C] text-white'
                    : 'text-[#524A44] hover:text-[#1D1A18]'
                }`}
              >
                Table (2-12)
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('event')}
                className={`cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  mode === 'event'
                    ? 'bg-[#38C172] text-white'
                    : 'text-[#524A44] hover:text-[#1D1A18]'
                }`}
              >
                <PartyPopper className="h-3.5 w-3.5" />
                <span>Lounge (20-70)</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#524A44]">
                    Guest Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="mt-1.5 w-full rounded-xl border border-[#1D1A18]/15 bg-white px-3.5 py-2.5 text-sm text-[#1D1A18] placeholder:text-[#524A44]/45 focus:border-[#FF6B2B] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#524A44]">
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#1D1A18]/15 bg-white px-3.5 py-2.5 text-sm text-[#1D1A18] placeholder:text-[#524A44]/45 focus:border-[#FF6B2B] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#524A44] flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-[#FF6B2B]" /> Date
                  </span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1D1A18]/15 bg-white px-3 py-2 text-sm text-[#1D1A18] focus:border-[#FF6B2B] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#524A44] flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#FF6B2B]" /> Time
                  </span>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1D1A18]/15 bg-white px-3 py-2 text-sm text-[#1D1A18] focus:border-[#FF6B2B] focus:outline-none"
                  >
                    <option>12:30 PM</option>
                    <option>02:00 PM</option>
                    <option>05:00 PM</option>
                    <option>07:30 PM</option>
                    <option>09:00 PM</option>
                    <option>10:00 PM</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#524A44] flex items-center gap-1">
                    <Users className="h-3 w-3 text-[#38C172]" /> Guests
                  </span>
                  <input
                    type="number"
                    min={mode === 'event' ? 15 : 1}
                    max={mode === 'event' ? 70 : 14}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1D1A18]/15 bg-white px-3 py-2 text-sm text-[#1D1A18] focus:border-[#FF6B2B] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#524A44]">
                  Occasion / Seating Preference
                </span>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#1D1A18]/15 bg-white px-3.5 py-2.5 text-sm text-[#1D1A18] focus:border-[#FF6B2B] focus:outline-none"
                >
                  <option>Evening Dinner</option>
                  <option>Cafe & Fondue Date</option>
                  <option>Birthday Celebration</option>
                  <option>Kitty Party / Intimate Soiree</option>
                  <option>Family Gathering</option>
                </select>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-[#524A44] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 accent-[#FF6B2B]"
                />
                <span>
                  I agree to share booking details solely for table coordination in accordance
                  with the{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPrivacy();
                    }}
                    className="cursor-pointer underline font-semibold text-[#FF6B2B] hover:text-[#1D1A18]"
                  >
                    Privacy & Security Policy
                  </button>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="cursor-pointer w-full rounded-full bg-[#C2410C] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#1D1A18]"
              >
                {mode === 'event' ? 'Request Private Lounge Slot' : 'Confirm Table Request'}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#524A44]">
                <Lock className="h-3 w-3 text-[#38C172]" />
                <span>Zero third-party data sharing • Client-side protected form</span>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
