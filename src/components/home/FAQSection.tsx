import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { categories } from '@/data/productData';
import SectionHeading from '@/components/SectionHeading';

export default function FAQSection() {
  const [openCategory, setOpenCategory] = useState<string | null>(categories[0].id);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our products and manufacturing process."
        />

        <div className="max-w-3xl mx-auto space-y-4">
          {categories.map((category) => (
            <div key={category.id} className="border border-navy-100 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenCategory(openCategory === category.id ? null : category.id)}
                className="w-full flex items-center justify-between p-5 bg-navy-50 hover:bg-navy-100 transition-colors"
              >
                <span className="text-base font-bold text-navy-800">{category.name} FAQ</span>
                <ChevronDown
                  className={`w-5 h-5 text-navy-500 transition-transform duration-200 ${
                    openCategory === category.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openCategory === category.id && (
                <div className="divide-y divide-navy-100">
                  {category.faq.map((item, i) => {
                    const qKey = `${category.id}-${i}`;
                    const isOpen = openQuestion === qKey;
                    return (
                      <div key={qKey}>
                        <button
                          onClick={() => setOpenQuestion(isOpen ? null : qKey)}
                          className="w-full flex items-center justify-between p-4 text-left hover:bg-navy-50 transition-colors"
                        >
                          <span className="text-sm font-medium text-navy-700 pr-4">{item.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-navy-400 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 text-sm text-gray-500 leading-relaxed animate-fade-in">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
