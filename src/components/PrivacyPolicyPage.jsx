import { ArrowLeft, Lock, ShieldCheck, Eye, Server, FileCheck2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/laDelicheData';

/**
 * Dedicated Privacy Policy, Guest Data Security & Terms of Dining view.
 */
export default function PrivacyPolicyPage({ onBack }) {
  const securityPillars = [
    {
      icon: Lock,
      title: 'Minimal Data Collection',
      body: 'We collect only the essential details needed to coordinate your table or private celebration — your name, contact phone number, preferred date/time, and party size.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero Third-Party Sale',
      body: 'Lá Deliché never sells, rents, or trades guest contact numbers or reservation records to third-party marketing brokers or external ad networks.',
    },
    {
      icon: Server,
      title: 'Transport & Storage Hygiene',
      body: 'Interactive booking preferences remain strictly inside your active browser session unless submitted for host coordination. External platform links follow their respective HTTPS policies.',
    },
    {
      icon: Eye,
      title: 'On-Premises Guest Safety',
      body: 'For the safety of guests, staff, and private event attendees at our Rajendar Nagar, Sahibabad lounge, common dining zones operate standard entry-point CCTV monitoring.',
    },
  ];

  return (
    <section className="relative z-10 min-h-screen pt-28 pb-20 px-4 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#FF6B2B]/25 bg-white/95 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1D1A18] transition hover:border-[#FF6B2B] hover:text-[#FF6B2B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Lá Deliché</span>
        </button>

        <div className="glass-panel-warm rounded-3xl p-7 sm:p-11 space-y-8">
          <div className="border-b border-[#1D1A18]/10 pb-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#22B567] font-semibold">
              <FileCheck2 className="h-4 w-4" />
              <span>Security & Governance</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1D1A18] mt-2">
              Privacy Policy & Guest Data Security
            </h1>
            <p className="text-xs sm:text-sm text-[#524A44] mt-2">
              Effective Date: December 7, 2026 • Applies to {RESTAURANT_INFO.name} (
              {RESTAURANT_INFO.neighborhood}, {RESTAURANT_INFO.city})
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {securityPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#38C172]/25 bg-white p-5 space-y-2"
                >
                  <div className="flex items-center gap-2.5 text-[#FF6B2B]">
                    <Icon className="h-4 w-4" />
                    <h2 className="font-display text-2xl font-semibold text-[#1D1A18]">
                      {pillar.title}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#524A44] leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="space-y-6 text-sm text-[#524A44] leading-relaxed">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1D1A18]">
                1. Purpose of Reservation Information
              </h3>
              <p className="mt-1.5">
                Information entered in the table or private lounge request modal (such as guest
                name, phone number, seating preference, and celebration type) is used solely to
                prepare your seating or private event inquiry for 20 to 70 guests.
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1D1A18]">
                2. Browser Sessions & Maps Integration
              </h3>
              <p className="mt-1.5">
                This website renders interactive dining visuals locally in your browser without
                invasive behavioral tracking cookies. Embedded map previews load via standard
                HTTPS map tiles.
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1D1A18]">
                3. External Dining Platforms
              </h3>
              <p className="mt-1.5">
                Links to Zomato, Magicpin, VenueLook, Restaurant Guru, and Instagram open
                third-party platforms governed by their own privacy and security policies.
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1D1A18]">
                4. Data Access, Correction & Removal
              </h3>
              <p className="mt-1.5">
                Guests may request correction or deletion of any reservation contact record at
                any time by visiting our reception desk at {RESTAURANT_INFO.address} during
                operating hours ({RESTAURANT_INFO.hours}).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
