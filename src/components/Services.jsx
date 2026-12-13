import React from 'react';
import { FiCheckCircle, FiClipboard, FiMessageCircle, FiTool } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const steps = [
  {
    number: '०१',
    icon: FiMessageCircle,
    title: 'समस्या बताएँ',
    description: 'कॉल करें या उपकरण का नाम और उसमें आ रही समस्या हमें भेजें।'
  },
  {
    number: '०२',
    icon: FiClipboard,
    title: 'मरम्मत के बारे में बात करें',
    description: 'हम समस्या समझकर बताएँगे कि उपकरण दुकान पर लाने के लिए आगे क्या करना है।'
  },
  {
    number: '०३',
    icon: FiTool,
    title: 'उपकरण की मरम्मत',
    description: 'हमारी दुकान में Cooler, Fan, Iron और Mixer जैसे घरेलू उपकरणों की मरम्मत होती है।'
  }
];

const Services = () => (
  <section id="services" className="bg-slate-50 py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          मरम्मत पर केंद्रित दुकान
        </span>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          उपकरणों की मरम्मत, आसान तरीके से
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          Vishwakarma Electric का पूरा ध्यान घरेलू उपकरणों की मरम्मत पर है। हम बिजली के उपकरण नहीं बेचते और न ही सामान्य वायरिंग का काम करते हैं।
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <article
            key={step.number}
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                <SafeIcon icon={step.icon} />
              </div>
              <span className="text-sm font-bold tracking-widest text-slate-300">
                {step.number}
              </span>
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">{step.title}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{step.description}</p>
          </article>
        ))}
      </div>
      <div className="mt-9 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm leading-relaxed text-blue-950">
        <SafeIcon icon={FiCheckCircle} className="mt-0.5 flex-shrink-0 text-lg text-blue-600" />
        <p>कोई दूसरा उपकरण है? पहले संपर्क करें और पूछें कि उसकी मरम्मत हो पाएगी या नहीं।</p>
      </div>
    </div>
  </section>
);

export default Services;
