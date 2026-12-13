import React from 'react';
import {FaBlender,FaFan,FaPlug,FaSnowflake,FaTools} from 'react-icons/fa';
import {FiHelpCircle} from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const appliances=[
  {
    name: 'Cooler',
    description: 'घर में इस्तेमाल होने वाले Cooler की मरम्मत।',
    icon: FaSnowflake
  },
  {
    name: 'Fan',
    description: 'रोज़मर्रा के घरेलू Fan की मरम्मत। Fan wire winding,machine और हाथ—दोनों तरीकों से की जाती है।',
    icon: FaFan
  },
  {
    name: 'Electric iron',
    description: 'Electric iron की जाँच और मरम्मत।',
    icon: FaPlug
  },
  {
    name: 'Mixer and grinder',
    description: 'घरेलू Mixer and grinder की मरम्मत के लिए संपर्क करें।',
    icon: FaBlender
  },
  {
    name: 'Other small appliances',
    description: 'दूसरे घरेलू बिजली के उपकरणों के बारे में पूछें।',
    icon: FaTools
  },
  {
    name: 'Not sure?',
    description: 'उपकरण का नाम और समस्या बताने के लिए हमें कॉल करें।',
    icon: FiHelpCircle
  }
];

const Products=()=> (
  <section id="products" className="bg-white py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">मरम्मत की सुविधा</span>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">किन उपकरणों की मरम्मत करते हैं</h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          हम उपकरणों की मरम्मत करते हैं,उन्हें बेचते नहीं। किसी दूसरे उपकरण या खास खराबी के बारे में जानने के लिए पहले कॉल करें।
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {appliances.map((appliance)=> (
          <article key={appliance.name} className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:border-blue-200 hover:bg-blue-50/60 hover:shadow-lg">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-blue-600 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white">
              <SafeIcon icon={appliance.icon} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">{appliance.name}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{appliance.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a href="tel:+919334539594" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-4 font-semibold text-white transition hover:bg-blue-700">
          मरम्मत के बारे में पूछने के लिए कॉल करें
        </a>
      </div>
    </div>
  </section>
);

export default Products;
