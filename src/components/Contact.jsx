import React, { useState } from 'react';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import { submitContactForm } from '../config/api';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: ''
};

const repairOptions = [
  ['cooler-repair', 'Cooler की मरम्मत'],
  ['fan-repair', 'Fan की मरम्मत'],
  ['iron-repair', 'Iron की मरम्मत'],
  ['mixer-repair', 'Mixer या grinder की मरम्मत'],
  ['other-appliance', 'दूसरा उपकरण']
];

const mainAddress = 'Shiv nagar,Punpun,Bandh chauraha,NH-83,Pin code - 804453';
const oldAddress = 'Rajendra Awasiya School,Ramesh Colony,Dariyapur Road,Kurthaul 804453';
const mapAddress = 'G445+C3';
const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapAddress)}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const fieldValue = name === 'phone' ? value.replace(/[^0-9]/g, '').slice(0, 10) : value;
    setFormData((current) => ({ ...current, [name]: fieldValue }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await submitContactForm(formData);
      setSubmitStatus('success');
      setFormData(initialFormData);
    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      window.setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            संपर्क करें
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            उपकरण की मरम्मत करवानी है?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            बताइए किस उपकरण में समस्या है,या दुकान आने से पहले हमें कॉल करें।
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                आपका नाम
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                  placeholder="नाम"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                ईमेल
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                फ़ोन नंबर
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                  placeholder="10 अंकों का फ़ोन नंबर"
                  title="कृपया 10 अंकों का फ़ोन नंबर दर्ज करें"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                उपकरण
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                >
                  <option value="">उपकरण चुनें</option>
                  {repairOptions.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-2 text-sm font-medium text-slate-700">
              समस्या क्या है?
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
                disabled={isSubmitting}
                className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                placeholder="उपकरण का मॉडल,यदि पता हो,और उसमें आ रही समस्या बताएँ"
              />
            </label>

            {submitStatus && (
              <p
                role="status"
                className={`rounded-xl p-4 text-sm ${
                  submitStatus === 'success'
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'bg-red-50 text-red-800'
                }`}
              >
                {submitStatus === 'success'
                  ? 'आपका संदेश भेज दिया गया है। संपर्क करने के लिए धन्यवाद।'
                  : 'संदेश नहीं भेजा जा सका। कृपया हमें सीधे कॉल करें।'}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <SafeIcon icon={FiSend} />
              {isSubmitting ? 'भेजा जा रहा है…' : 'मरम्मत के लिए पूछताछ भेजें'}
            </button>
          </form>

          <aside className="space-y-5">
            <a
              href="tel:+919334539594"
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-md"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                <SafeIcon icon={FiPhone} />
              </span>
              <span>
                <span className="block font-semibold text-slate-900">हमें कॉल करें</span>
                <span className="mt-1 block text-slate-600">+91 93345 39594</span>
              </span>
            </a>

            <a
              href="tel:+919470476212"
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-md"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                <SafeIcon icon={FiPhone} />
              </span>
              <span>
                <span className="block font-semibold text-slate-900">संपर्क के लिए दूसरा नंबर</span>
                <span className="mt-1 block text-slate-600">+91 94704 76212</span>
              </span>
            </a>

            <a
              href="mailto:hello@vishwakarmaelectric.in"
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-md"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
                <SafeIcon icon={FiMail} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-slate-900">ईमेल</span>
                <span className="mt-1 block break-all text-slate-600">
                  hello@vishwakarmaelectric.in
                </span>
              </span>
            </a>

            <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
              <div className="flex gap-4">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                  <SafeIcon icon={FiMapPin} />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">मुख्य शाखा</h3>
                  <p className="mt-1 leading-relaxed text-slate-600">{mainAddress}</p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    रास्ता देखें
                  </a>
                </div>
              </div>
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
                <iframe
                  src={mapUrl}
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vishwakarma Electric की मुख्य शाखा का नक्शा"
                />
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-amber-50 text-xl text-amber-600">
                <SafeIcon icon={FiMapPin} />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">
                  पुराना पता भी संपर्क के लिए उपलब्ध
                </h3>
                <p className="mt-1 leading-relaxed text-slate-600">{oldAddress}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Contact;
