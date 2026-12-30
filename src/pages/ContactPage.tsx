import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Navigation,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { RESTAURANT, getWhatsAppUrl } from '../data/restaurant';
import { SatelliteMap } from '../components/SatelliteMap';

interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  inquiryType: string;
  date: string;
  time: string;
  guests: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'mohini-udupi-inquiries';

function loadInquiries(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as BookingRecord[]) : [];
  } catch {
    return [];
  }
}

export function ContactPage() {
  const today = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Table Booking');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('09:00');
  const [guests, setGuests] = useState('2');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingRecord | null>(null);
  const [recentCount, setRecentCount] = useState<number>(() => loadInquiries().length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    const record: BookingRecord = {
      id: `MU-${Date.now().toString().slice(-5)}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      inquiryType,
      date,
      time,
      guests,
      message: message.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    try {
      const existing = loadInquiries();
      const updated = [record, ...existing].slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setRecentCount(updated.length);
    } catch {
      // Ignore storage quota issues gracefully
    }

    setConfirmation(record);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  const buildBookingWhatsAppText = (rec: BookingRecord) =>
    `Hello Mohini Udupi Pure Veg Restaurant,\nReference: ${rec.id}\nType: ${rec.inquiryType}\nName: ${rec.name}\nPhone: ${rec.phone}\nDate: ${rec.date} at ${rec.time}\nGuests: ${rec.guests}${rec.message ? `\nNote: ${rec.message}` : ''}`;

  return (
    <div>
      {/* Page Header */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 lg:pt-16">
        <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
          Visit or Reach Us
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-[#1D231E] sm:text-5xl dark:text-[#F4EFE6]">
          Contact &amp; Location
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#545E55] dark:text-[#B2BBB3]">
          Find us directly in Pirni, Nagve, Verna, Goa using the zoomed-in satellite map below,
          call us directly, or send a table booking inquiry.
        </p>
      </section>

      {/* Full-Width Zoomed-In Satellite View Map */}
      <section aria-label="Full-Width Satellite View Map" className="w-full border-y border-[#E2D9C5] dark:border-[#2C352D]">
        <SatelliteMap
          heightClass="h-[380px] sm:h-[440px]"
          fullBleed={true}
          showCaption={false}
          title="Mohini Udupi Pure Veg Restaurant Full-Width Satellite Map"
        />
        <div className="bg-[#F2ECE0] dark:bg-[#1A201B]">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                  {RESTAURANT.fullAddress}
                </p>
                <p className="text-xs tabular-nums text-[#545E55] dark:text-[#B2BBB3]">
                  Exact Satellite Coordinates: {RESTAURANT.coordsText} · Zoom 20
                </p>
              </div>
            </div>

            <a
              href={RESTAURANT.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#1E5631] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#E8AF38] dark:text-[#121613] dark:hover:bg-[#F2C15A] whitespace-nowrap shrink-0"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Details & Booking Form */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Business Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2D9C5] bg-white p-7 dark:border-[#2C352D] dark:bg-[#1A201B]">
              <h2 className="font-display text-2xl font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                Restaurant Details
              </h2>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#545E55] dark:text-[#B2BBB3]">
                      Address
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1D231E] dark:text-[#F4EFE6]">
                      {RESTAURANT.name}
                      <br />
                      {RESTAURANT.addressLine1}
                      <br />
                      {RESTAURANT.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#545E55] dark:text-[#B2BBB3]">
                      Opening Hours
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1D231E] dark:text-[#F4EFE6]">
                      Monday to Sunday
                      <br />
                      <span className="tabular-nums">6:30 AM – 10:30 PM</span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#545E55] dark:text-[#B2BBB3]">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${RESTAURANT.phoneTel}`}
                        className="font-semibold tabular-nums text-[#1E5631] hover:underline dark:text-[#E8AF38]"
                      >
                        {RESTAURANT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1E5631] px-4 py-2.5 text-sm font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#2E7D47] dark:hover:bg-[#389455]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {RESTAURANT.phoneDisplay}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#1E5631]/35 bg-[#FAF6EE] px-4 py-2.5 text-sm font-semibold text-[#1E5631] hover:bg-[#1E5631] hover:text-[#FAF6EE] dark:border-[#E8AF38]/40 dark:bg-[#121613] dark:text-[#E8AF38] dark:hover:bg-[#E8AF38] dark:hover:text-[#121613]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={RESTAURANT.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4CAB2] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#1D231E] hover:border-[#1E5631] dark:border-[#3A433C] dark:text-[#F4EFE6] dark:hover:border-[#E8AF38]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Table Booking & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2D9C5] bg-white p-7 sm:p-8 dark:border-[#2C352D] dark:bg-[#1A201B]">
              <h2 className="font-display text-2xl font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                Table Booking &amp; Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-[#545E55] dark:text-[#B2BBB3]">
                Planning a family breakfast, group lunch, or parcel inquiry? Share your details
                below and optionally forward them straight to us on WhatsApp.
              </p>

              {confirmation ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#1E5631]/30 bg-[#EBF3EC] p-6 dark:border-[#4BA868]/35 dark:bg-[#1B2B20]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E5631] dark:text-[#6AD18B]" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                        Request Saved ({confirmation.id})
                      </h3>
                      <p className="mt-1 text-sm text-[#3F4A41] dark:text-[#CBE6D3]">
                        Thank you, {confirmation.name}. Your {confirmation.inquiryType.toLowerCase()} for{' '}
                        {confirmation.guests} {confirmation.guests === '1' ? 'guest' : 'guests'} on{' '}
                        {confirmation.date} at {confirmation.time} has been saved locally. To
                        confirm immediately with our team, tap WhatsApp below.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={getWhatsAppUrl(buildBookingWhatsAppText(confirmation))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1E5631] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#E8AF38] dark:text-[#121613]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Send via WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setConfirmation(null)}
                          className="inline-flex min-h-[42px] items-center rounded-lg border border-[#1E5631]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#1D231E] dark:border-[#4BA868]/40 dark:bg-[#121613] dark:text-[#F4EFE6] cursor-pointer"
                        >
                          Submit Another Request
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#A63A3A]/30 bg-[#FDF0F0] px-4 py-3 text-sm text-[#7E2323] dark:border-[#E07A7A]/35 dark:bg-[#2E1A1A] dark:text-[#F6B4B4]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1D231E] placeholder:text-[#7A8279] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3.5 py-2.5 text-sm tabular-nums text-[#1D231E] placeholder:text-[#7A8279] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1D231E] placeholder:text-[#7A8279] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-type"
                        className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="booking-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1D231E] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                      >
                        <option value="Table Booking">Table Booking</option>
                        <option value="Group Breakfast / Lunch">Group Breakfast / Lunch</option>
                        <option value="Takeaway / Parcel Inquiry">Takeaway / Parcel Inquiry</option>
                        <option value="General Question">General Question</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                      >
                        Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3 py-2.5 text-sm tabular-nums text-[#1D231E] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                      >
                        Time (6:30–22:30)
                      </label>
                      <input
                        id="booking-time"
                        type="time"
                        min="06:30"
                        max="22:30"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3 py-2.5 text-sm tabular-nums text-[#1D231E] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                      >
                        Guests
                      </label>
                      <select
                        id="booking-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3 py-2.5 text-sm tabular-nums text-[#1D231E] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                      >
                        {['1', '2', '3', '4', '5', '6', '8', '10+'].map((g) => (
                          <option key={g} value={g}>
                            {g} {g === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="mb-1.5 block text-xs font-semibold text-[#1D231E] dark:text-[#F4EFE6]"
                    >
                      Special Request or Message
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Jain preparation, seating preference, parcel dishes..."
                      className="w-full rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1D231E] placeholder:text-[#7A8279] focus:border-[#1E5631] focus:outline-none dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:focus:border-[#E8AF38]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#1E5631] px-6 py-3 text-sm font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#E8AF38] dark:text-[#121613] dark:hover:bg-[#F2C15A] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Booking Inquiry
                    </button>
                    {recentCount > 0 && (
                      <span className="text-xs tabular-nums text-[#545E55] dark:text-[#B2BBB3]">
                        {recentCount} saved {recentCount === 1 ? 'inquiry' : 'inquiries'} on this device
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
