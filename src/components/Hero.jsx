import React from 'react';
import {FiArrowRight, FiPhone, FiTool} from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import GalaxyBackground from './GalaxyBackground';

const repairTypes = ['Cooler', 'Fan', 'Iron', 'Mixer and grinder', 'Other'];

const Hero = () => {
  const scrollToRepairs = () => {
    document.getElementById('products')?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />
      <GalaxyBackground />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-8 text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-4 py-2 text-sm font-medium text-blue-200">
            <SafeIcon icon={FiTool} /> Punpun में घरेलू उपकरणों की मरम्मत
          </div>
          <div>
            <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Vishwakarma <span className="block text-blue-400">Electric</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              आपके घर के रोज़मर्रा के उपकरणों की भरोसेमंद मरम्मत। बताइए किस उपकरण को ठीक करवाना है—हम आगे का रास्ता बताएँगे।
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={scrollToRepairs} className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-7 py-4 font-semibold text-white transition hover:bg-blue-400">
              मरम्मत वाले उपकरण देखें <SafeIcon icon={FiArrowRight} />
            </button>
            <a href="tel:+919334539594" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10">
              <SafeIcon icon={FiPhone} /> हमें कॉल करें
            </a>
          </div>
          <p className="text-sm text-slate-400">यहाँ केवल मरम्मत की सुविधा है—बिजली के उपकरण बिक्री के लिए नहीं हैं।</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-md sm:p-9">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">किस उपकरण को ठीक करवाना है?</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">अपने उपकरण को फिर से चालू करवाएँ।</h2>
          <p className="mt-4 leading-relaxed text-slate-300">Punpun की दुकान पर आएँ या मरम्मत के बारे में पूछने के लिए हमें कॉल करें।</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {repairTypes.map((type) => (
              <div key={type} className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-5 text-center font-medium text-white">
                {type}
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-2xl border border-blue-300/15 bg-blue-300/5 p-4 text-sm leading-relaxed text-slate-300">
            Fan wire winding, machine और हाथ—दोनों तरीकों से की जाती है।
          </p>
          <a href="#contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-300 transition hover:text-white">
            दुकान का पता और संपर्क जानकारी <SafeIcon icon={FiArrowRight} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
