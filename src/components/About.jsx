import React from 'react';
import {FiMapPin,FiTool} from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const milestones=[
  {year: '2000',title: 'सिपारा में दुकान शुरू हुई',description: 'Vishwakarma Electric ने पटना में ग्राहकों की सेवा शुरू की।'},
  {year: '2012',title: 'सलाह का काम जारी रहा',description: 'अप्रत्याशित परिस्थितियों के कारण दुकान बंद हुई,लेकिन सलाह का काम जारी रहा।'},
  {year: '2016',title: 'दुकान फिर खुली',description: 'व्यवसाय ने सिपारा,पटना में दोबारा दुकान शुरू की।'},
  {year: '2024',title: 'कुरथौल में नई जगह',description: 'Rajendra Awasiya School,Ramesh Colony,Dariyapur Road,Kurthaul 804453 में दुकान खोली गई।'},
  {year: '2026+',title: 'Punpun में मुख्य शाखा',description: 'मुख्य शाखा अब Shiv nagar,Punpun,Bandh chauraha,NH-83 में है। पुराना Kurthaul पता भी संपर्क के लिए उपलब्ध है।'}
];

function About() {
  return (
    <section id="about" className="bg-slate-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-2xl text-blue-300">
              <SafeIcon icon={FiTool} />
            </div>
            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              दुकान के बारे में
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              स्थानीय दुकान,अब एक स्पष्ट उद्देश्य के साथ।
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Vishwakarma Electric ने पटना में कई पड़ावों के दौरान ग्राहकों की सेवा की है।
              2026+ में हम घरेलू उपकरणों की मरम्मत की दुकान हैं—Cooler,Fan,Iron और Mixer
              जैसे उपकरणों की मरम्मत हमारा मुख्य काम है।
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-200">
              <SafeIcon icon={FiMapPin} className="mt-1 flex-shrink-0 text-blue-300" />
              <p>मुख्य शाखा: Shiv nagar,Punpun,Bandh chauraha,NH-83,Pin code - 804453</p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              पुराना Kurthaul पता भी संपर्क के लिए उपलब्ध है।
            </p>
          </div>
          <div className="relative space-y-5 border-l border-white/10 pl-6 sm:pl-8">
            {milestones.map((milestone) => (
              <article key={milestone.year} className="relative">
                <span className="absolute -left-[1.95rem] top-1 h-3 w-3 rounded-full bg-blue-400 ring-4 ring-slate-950 sm:-left-[2.45rem]" />
                <p className="text-sm font-bold uppercase tracking-widest text-blue-300">
                  {milestone.year}
                </p>
                <h3 className="mt-1 text-xl font-semibold">{milestone.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{milestone.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
