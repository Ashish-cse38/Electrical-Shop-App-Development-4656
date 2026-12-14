import React from 'react';
import {FiMail, FiMapPin, FiPhone, FiTool} from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const links = [
  ['home', 'होम'],
  ['services', 'मरम्मत की प्रक्रिया'],
  ['products', 'मरम्मत वाले उपकरण'],
  ['about', 'दुकान के बारे में'],
  ['contact', 'संपर्क']
];

const Footer = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3 text-xl font-bold">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-xl text-blue-300">
              <SafeIcon icon={FiTool} />
            </span>
            Vishwakarma Electric
          </div>
          <p className="mt-5 max-w-sm leading-relaxed text-slate-400">
            Punpun में घरेलू उपकरणों की मरम्मत की दुकान। हम उपकरणों की मरम्मत करते हैं, बिक्री नहीं। मुख्य शाखा NH-83 पर Bandh chauraha के पास है।
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-300">
            जानकारी
          </h2>
          <ul className="mt-5 space-y-3">
            {links.map(([id, label]) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className="text-slate-400 transition hover:text-blue-300"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-300">
            संपर्क जानकारी
          </h2>
          <div className="mt-5 space-y-4">
            <a
              href="tel:+919334539594"
              className="flex items-center gap-3 text-slate-400 transition hover:text-blue-300"
            >
              <SafeIcon icon={FiPhone} className="text-blue-300" />
              +91 93345 39594
            </a>
            <a
              href="tel:+919470476212"
              className="flex items-center gap-3 text-slate-400 transition hover:text-blue-300"
            >
              <SafeIcon icon={FiPhone} className="text-blue-300" />
              +91 94704 76212
            </a>
            <a
              href="mailto:hello@vishwakarmaelectric.in"
              className="flex items-start gap-3 break-all text-slate-400 transition hover:text-blue-300"
            >
              <SafeIcon icon={FiMail} className="mt-1 flex-shrink-0 text-blue-300" />
              hello@vishwakarmaelectric.in
            </a>
            <p className="flex items-start gap-3 leading-relaxed text-slate-400">
              <SafeIcon icon={FiMapPin} className="mt-1 flex-shrink-0 text-blue-300" />
              <span>
                मुख्य शाखा: Shiv nagar, Punpun, Bandh chauraha, NH-83, Pin code - 804453
                <span className="mt-2 block text-sm text-slate-500">
                  पुराना Kurthaul पता भी संपर्क के लिए उपलब्ध है।
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-slate-500 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Vishwakarma Electric। Punpun में घरेलू उपकरणों की मरम्मत।
        </p>
      </div>
    </footer>
  );
};

export default Footer;
