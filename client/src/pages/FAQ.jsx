import { Link } from 'react-router-dom';
import { useSEO } from '../seo/useSEO';

const questions = [
  {
    q: 'What details do I need for a spare parts quote?',
    a: 'Send the part name, quantity, vehicle model, year, fuel type and transmission. Include your delivery PIN code so the team can check shipping. For example, ask for one front brake pad set for a 2018 Honda City petrol CVT.',
    path: '/quote', label: 'Request a quote',
  },
  {
    q: 'Can I find a part without its original part number?',
    a: 'Yes. Attach a clear photo of the old part and any labels to your quote request. For a mirror or lamp, specify left or right as seen from inside the car facing forward.',
    path: '/quote', label: 'Send a part photo',
  },
  {
    q: 'Does a model match guarantee that a part fits?',
    a: 'No. The same model can have different engines, gearboxes and production revisions. Use the model list to narrow your search, then ask the team to check your vehicle identification number (VIN) or chassis number privately before ordering.',
    path: '/models', label: 'Browse by model',
  },
  {
    q: 'Where can I buy Honda, BMW or Mercedes-Benz spare parts in Mumbai?',
    a: 'Beena Auto Accessories is at 428, Lamington Road, Opera House, Mumbai. Contact the shop with your vehicle details to check stock before visiting.',
    path: '/contact', label: 'Get directions and contact details',
  },
  {
    q: 'How do I check delivery outside Mumbai?',
    a: 'Beena Auto Accessories ships by courier across India. Share the part name and destination PIN code to confirm availability, courier charges and estimated arrival. Dispatch is the date the parcel leaves the shop.',
    path: '/policies#shipping', label: 'Read the shipping policy',
  },
  {
    q: 'What should a workshop include in a bulk enquiry?',
    a: 'List each vehicle separately with its model, year and variant. For each part, specify the quantity and whether you need individual pieces or complete sets. Include any part numbers you already have.',
    path: '/contact', label: 'Contact the trade team',
  },
];

const seo = {
  title: 'Spare Parts FAQ | Fitment, Quotes & Delivery | Beena Auto Mumbai',
  description: 'Find out how to identify a Honda, BMW or Mercedes-Benz part, check compatibility, request a quote and arrange delivery from Beena Auto Accessories in Mumbai.',
  canonical: '/faq',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ q, a }) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
};

export default function FAQ() {
  useSEO(seo);
  return (
    <section className="bg-gray-50 px-4 pt-32 pb-20">
      <div className="max-w-3xl mx-auto">
        <p className="text-primary font-bold uppercase tracking-widest text-xs mb-3">Beena Auto Accessories</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-secondary italic tracking-tight mb-8">Spare parts FAQs</h1>
        <div className="space-y-4">
          {questions.map(({ q, a, path, label }) => (
            <article key={q} className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="font-bold text-secondary text-lg">{q}</h2>
              <p className="text-gray-600 leading-relaxed my-3">{a}</p>
              <Link to={path} className="text-secondary font-bold text-sm underline underline-offset-4">{label} &rarr;</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
