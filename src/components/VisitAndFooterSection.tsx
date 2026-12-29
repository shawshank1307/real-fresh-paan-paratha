import React, { useMemo, useState } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useActiveEffects } from '../config/effectsConfig';
import { SHOP_INFO } from '../data/shopData';
import { BrandLogo } from './BrandLogo';

function getSydneyOpenStatus(): { open: boolean; label: string } {
  try {
    const parts = new Intl.DateTimeFormat('en-AU', {
      timeZone: 'Australia/Sydney',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(new Date());

    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const mins = hour * 60 + minute;

    const openMins = 6 * 60 + 30;
    const closeMins = 23 * 60;
    const isOpen = mins >= openMins && mins < closeMins;

    return {
      open: isOpen,
      label: isOpen
        ? 'Open now in Wentworthville · Closes 11:00 pm'
        : 'Currently closed · Opens 6:30 am Sydney time',
    };
  } catch {
    return { open: true, label: 'Open daily 6:30 am – 11:00 pm' };
  }
}

export const VisitAndFooterSection: React.FC = () => {
  const status = useMemo(() => getSydneyOpenStatus(), []);
  const { flags } = useActiveEffects();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [guests, setGuests] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [submittedPreview, setSubmittedPreview] = useState(false);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: string[] = [];
    if (!name.trim()) nextErrors.push('Enter your name so the shop knows who to call back.');
    if (!contact.trim()) nextErrors.push('Enter a phone number or email address.');
    if (!notes.trim()) nextErrors.push('Tell us roughly what food or trays you are asking about.');

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      setSubmittedPreview(false);
      return;
    }
    setErrors([]);
    setSubmittedPreview(true);
  };

  const whatsappCateringHref = useMemo(() => {
    const msg = [
      'Hi Real Fresh Paratha, catering enquiry from your site:',
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      guests.trim() ? `Guests / Date: ${guests.trim()}` : null,
      `Dishes: ${notes.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/61420643258?text=${encodeURIComponent(msg)}`;
  }, [name, contact, guests, notes]);

  return (
    <>
      <section
        id="visit"
        aria-labelledby="visit-heading"
        className="relative overflow-hidden bg-transparent py-14 sm:py-20"
      >
        {flags.paperGrainBackground && (
          <div aria-hidden="true" className="paper-grain-layer pointer-events-none absolute inset-0 z-0" />
        )}

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 id="visit-heading" className="m-0 text-[clamp(2rem,4.4vw,3.3rem)] text-[#14432A]">
              Drop By 44 Station Street
            </h2>
            <p className="m-0 mt-2 text-base text-[#1D1A17]">
              Right across Station Street in Wentworthville — walk in for hot parathas off the
              tawa, message on WhatsApp, call ahead for pickup, or open Google’s delivery links.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="cream-panel flex flex-col justify-between gap-6 rounded-lg p-5 sm:p-7 lg:col-span-6">
              <div className="flex flex-col gap-5">
                <div className="inline-flex w-fit items-center gap-2 rounded-md border border-[#14432A]/45 bg-[#FBF5E8] px-3 py-1.5 text-xs font-bold text-[#14432A]">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      status.open ? 'bg-[#14432A]' : 'bg-[#8C7A5B]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{status.label}</span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-[#14432A]" aria-hidden="true" />
                  <div>
                    <h3 className="m-0 font-display text-xl text-[#14432A]">Address</h3>
                    <p className="m-0 mt-0.5 text-base font-medium text-[#1D1A17]">
                      {SHOP_INFO.address}
                    </p>
                    <a
                      href={SHOP_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#14432A] underline hover:text-[#825300]"
                    >
                      Open Google Maps ({SHOP_INFO.googleRating}★ · {SHOP_INFO.googleReviewCount} reviews)
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={20} className="mt-1 shrink-0 text-[#14432A]" aria-hidden="true" />
                  <div>
                    <h3 className="m-0 font-display text-xl text-[#14432A]">Opening Hours</h3>
                    <dl className="m-0 mt-1 flex flex-col gap-1 text-sm text-[#1D1A17] tabular-nums">
                      {SHOP_INFO.hours.map((row) => (
                        <div key={row.days} className="flex flex-wrap gap-x-3">
                          <dt className="font-bold text-[#4F463D]">{row.days}:</dt>
                          <dd className="m-0">{row.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={20} className="mt-1 shrink-0 text-[#14432A]" aria-hidden="true" />
                  <div>
                    <h3 className="m-0 font-display text-xl text-[#14432A]">Call or WhatsApp</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-4">
                      <a
                        href={SHOP_INFO.phoneHref}
                        className="inline-flex min-h-[44px] items-center text-lg font-bold tabular-nums text-[#14432A] underline decoration-[#825300]/70 hover:text-[#825300]"
                      >
                        {SHOP_INFO.phoneDisplay}
                      </a>
                      <a
                        href={SHOP_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#14432A] underline hover:text-[#825300]"
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                        <span>Message on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-md border border-[#8C7A5B]/55 bg-[#FBF5E8]">
                <a
                  href={SHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open satellite location map for Real Fresh Paratha, 44 Station Street, Wentworthville NSW 2145 on Google Maps"
                  className="group relative block w-full overflow-hidden bg-[#1D1A17]"
                  style={{ aspectRatio: '960 / 440' }}
                >
                  <img
                    src="./assets/shop/station-st-satellite.jpg"
                    alt="Aerial satellite view of Real Fresh Paratha at 44 Station Street, Wentworthville NSW 2145 and Station Street"
                    loading="lazy"
                    className="block h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A17]/35 via-transparent to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 top-2.5 rounded bg-[#14432A]/90 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FBF5E8] shadow-sm"
                  >
                    Satellite View
                  </span>

                  {/* Exact centered location pin at -33.8087, 150.9721 + beside label */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      <span className="absolute h-8 w-8 rounded-full bg-[#F2B233]/45" />
                      <span className="relative h-4 w-4 rounded-full border-2 border-[#FFFDF8] bg-[#C8321E] shadow-md" />
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded border border-[#14432A] bg-[#FBF5E8]/95 px-2.5 py-1 text-left shadow-md">
                        <span className="block text-xs font-bold leading-tight text-[#14432A]">
                          Real Fresh Paratha · 44 Station St
                        </span>
                        <span className="block text-[10px] leading-tight text-[#4F463D]">
                          Wentworthville NSW 2145
                        </span>
                      </span>
                    </span>
                  </span>
                </a>
                <div className="flex items-center justify-between border-t border-[#8C7A5B]/35 bg-[#EFE2C6] px-3.5 py-1 text-xs text-[#4F463D]">
                  <span>Satellite view · Short walk from Wentworthville Station</span>
                  <a
                    href={SHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center px-2 font-bold text-[#14432A] underline hover:text-[#825300]"
                  >
                    Open Google Maps
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={SHOP_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C8321E] px-4 py-3 text-sm font-bold text-[#FFF8EB] transition-colors hover:bg-[#AE2816]"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
                <a
                  href={SHOP_INFO.googleOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#14432A] bg-[#14432A] px-4 py-3 text-sm font-bold text-[#FBF5E8] transition-colors hover:bg-[#0E311E]"
                >
                  <span>Uber Eats &amp; DoorDash AU</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="cream-panel rounded-lg p-5 sm:p-7 lg:col-span-6">
              <h3 className="m-0 font-display text-2xl text-[#14432A] sm:text-3xl">
                Catering &amp; Party Trays
              </h3>
              <p className="m-0 mt-2 text-base text-[#1D1A17]">
                Need trays of hot samosas, vada pav, live chaat or curries for a birthday, temple
                gathering or office lunch around Wentworthville? Fill this in to send straight on
                WhatsApp or ring{' '}
                <a
                  href={SHOP_INFO.phoneHref}
                  className="font-bold text-[#14432A] underline"
                >
                  {SHOP_INFO.phoneDisplay}
                </a>
                .
              </p>

              {errors.length > 0 && (
                <div
                  role="alert"
                  className="mt-4 rounded-md border border-[#C8321E] bg-[#FFF2EE] p-3.5 text-sm text-[#1D1A17]"
                >
                  <p className="m-0 font-bold text-[#C8321E]">Please check these fields:</p>
                  <ul className="m-0 mt-1.5 list-disc pl-5">
                    {errors.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {submittedPreview ? (
                <div
                  role="status"
                  className="mt-5 rounded-md border border-[#14432A] bg-[#14432A] p-5 text-[#FBF5E8]"
                >
                  <h4 className="m-0 font-display text-xl text-[#F2B233]">
                    Ready to Send to Real Fresh Paratha
                  </h4>
                  <p className="m-0 mt-2 text-sm leading-relaxed text-[#FBF5E8]">
                    Thanks, {name}. Tap below to open WhatsApp with your party tray note pre-filled,
                    or call{' '}
                    <a href={SHOP_INFO.phoneHref} className="font-bold text-[#F2B233] underline">
                      {SHOP_INFO.phoneDisplay}
                    </a>{' '}
                    directly.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={whatsappCateringHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pressable inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F2B233] px-4 py-2 text-sm font-bold text-[#1D1A17] hover:bg-[#e1a327]"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedPreview(false)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-[#FBF5E8]/40 px-4 py-2 text-sm font-semibold text-[#FBF5E8] hover:border-[#F2B233] hover:text-[#F2B233]"
                    >
                      Edit enquiry details
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleEnquirySubmit} className="mt-5 flex flex-col gap-4">
                  <div>
                    <label htmlFor="cat-name" className="block text-sm font-bold text-[#1D1A17]">
                      Your name
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      placeholder="e.g. Priya Sharma"
                      className="mt-1 min-h-[46px] w-full rounded-md border border-[#8C7A5B]/75 bg-[#FFFDF8] px-3.5 py-2 text-base text-[#1D1A17] placeholder:text-[#4F463D]/70"
                    />
                  </div>

                  <div>
                    <label htmlFor="cat-contact" className="block text-sm font-bold text-[#1D1A17]">
                      Phone or email
                    </label>
                    <input
                      id="cat-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="e.g. 0412 345 678"
                      className="mt-1 min-h-[46px] w-full rounded-md border border-[#8C7A5B]/75 bg-[#FFFDF8] px-3.5 py-2 text-base text-[#1D1A17] placeholder:text-[#4F463D]/70"
                    />
                  </div>

                  <div>
                    <label htmlFor="cat-guests" className="block text-sm font-bold text-[#1D1A17]">
                      Event date &amp; approx. guests (optional)
                    </label>
                    <input
                      id="cat-guests"
                      type="text"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder="e.g. Saturday 18th, ~35 guests"
                      className="mt-1 min-h-[46px] w-full rounded-md border border-[#8C7A5B]/75 bg-[#FFFDF8] px-3.5 py-2 text-base text-[#1D1A17] placeholder:text-[#4F463D]/70"
                    />
                  </div>

                  <div>
                    <label htmlFor="cat-notes" className="block text-sm font-bold text-[#1D1A17]">
                      What dishes would you like?
                    </label>
                    <textarea
                      id="cat-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. 50 samosas, chole & paneer trays, gulab jamun"
                      className="mt-1 w-full rounded-md border border-[#8C7A5B]/75 bg-[#FFFDF8] px-3.5 py-2.5 text-base text-[#1D1A17] placeholder:text-[#4F463D]/70"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-md bg-[#14432A] px-6 py-3 text-base font-bold text-[#FBF5E8] transition-colors hover:bg-[#0E311E]"
                  >
                    Prepare Catering Enquiry
                  </button>
                  <p className="m-0 text-xs text-[#4F463D]">
                    Opens ready for WhatsApp or pickup confirmation via {SHOP_INFO.phoneDisplay}.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#14432A]/20 bg-[#14432A] px-4 pb-24 pt-10 text-[#F6E7C8] sm:px-6 sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div className="rounded-lg border border-[#F2B233]/30 bg-[#0E311E]/75 px-3.5 py-2.5">
              <BrandLogo variant="footer" />
            </div>
            <div>
              <p className="m-0 font-display text-xl text-[#F2B233]">{SHOP_INFO.name}</p>
              <p className="m-0 mt-0.5 text-sm text-[#FBF5E8]">{SHOP_INFO.tagline}</p>
              <p className="m-0 mt-1 text-xs text-[#F6E7C8]">
                {SHOP_INFO.address} · {SHOP_INFO.phoneDisplay}
              </p>
            </div>
          </div>

          <div className="max-w-md text-xs leading-relaxed text-[#F6E7C8]">
            <p className="m-0 font-bold text-[#F2B233]">
              Demo concept site · Marked noindex
            </p>
            <p className="m-0 mt-1">
              Built exclusively from genuine shop photography and verified Station Street menu
              prices for Real Fresh Paratha ({SHOP_INFO.googleRating}★ · {SHOP_INFO.googleReviewCount} Google reviews).
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
