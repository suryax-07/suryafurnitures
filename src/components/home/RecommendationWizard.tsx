import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Lightbulb, CheckCircle2, RefreshCw, MessageCircle } from 'lucide-react';
import { products, categories, type Product } from '@/data/productData';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';

type Step = 0 | 1 | 2 | 3 | 4 | 5;

interface Answers {
  industry?: string;
  userCount?: string;
  storageType?: string;
  productType?: string;
  capacity?: string;
}

const industryOptions = [
  'Manufacturing Industries',
  'Warehouses',
  'Schools',
  'Colleges',
  'Hospitals',
  'Hostels',
  'Government Organizations',
  'IT Companies',
  'Laboratories',
  'Commercial Buildings',
];

const userCountOptions = ['1-10 users', '10-50 users', '50-100 users', '100+ users'];
const storageTypeOptions = ['Personal Storage', 'Document Storage', 'Bulk Storage', 'Tool Storage', 'Dining / Utility'];
const productTypeOptions = ['Locker', 'Rack', 'Cabinet', 'Furniture'];
const capacityOptions = ['Compact', 'Medium', 'High Capacity', 'Custom'];

export default function RecommendationWizard() {
  const [step, setStep] = useState<Step>(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  const setAnswer = (key: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const next = () => setStep((s) => Math.min(s + 1, 5) as Step);
  const back = () => setStep((s) => Math.max(s - 1, 0) as Step);

  const generateRecommendations = () => {
    const productTypeCategoryMap: Record<string, Product['category'][]> = {
      Locker: ['industrial-lockers'],
      Rack: ['storage-racks'],
      Cabinet: ['filing-cabinets'],
      Furniture: ['industrial-furniture', 'stainless-steel-products'],
    };

    const storageTypeCategoryMap: Record<string, Product['category'][]> = {
      'Personal Storage': ['industrial-lockers'],
      'Document Storage': ['filing-cabinets'],
      'Bulk Storage': ['storage-racks'],
      'Tool Storage': ['industrial-furniture'],
      'Dining / Utility': ['stainless-steel-products'],
    };

    const capacityKeywordsMap: Record<string, string[]> = {
      Compact: ['compact', 'small', '4', '6', '2'],
      Medium: ['medium', '8', '12'],
      'High Capacity': ['high capacity', '24', '32', '56', 'heavy'],
      Custom: ['custom', 'customized'],
    };

    const selectedCategoryIds = answers.productType
      ? productTypeCategoryMap[answers.productType] || []
      : [];

    let filtered = answers.productType
      ? products.filter((p) => selectedCategoryIds.includes(p.category))
      : [...products];

    if (answers.industry) {
      filtered = filtered.filter((p) =>
        p.industries.some((ind) => ind.toLowerCase() === answers.industry!.toLowerCase())
      );
    }

    if (answers.storageType) {
      const storageCategoryIds = storageTypeCategoryMap[answers.storageType] || [];
      const storageMatchesProductType = storageCategoryIds.some((id) => selectedCategoryIds.includes(id));

      if (!answers.productType || storageMatchesProductType) {
        filtered = filtered.filter((p) => storageCategoryIds.includes(p.category));
      }
    }

    if (answers.userCount) {
      const count = parseInt(answers.userCount, 10);
      filtered = filtered.filter((p) => {
        if (p.doorCount == null) return true;
        if (count >= 100) return p.doorCount >= 18;
        if (count >= 50) return p.doorCount >= 12;
        if (count >= 10) return p.doorCount >= 6;
        return true;
      });
    }

    const scoreProduct = (product: Product) => {
      const text = [
        product.name,
        product.description,
        product.material,
        product.color ?? '',
        product.finish ?? '',
        ...product.features,
        ...product.applications,
        ...product.industries,
        product.category,
      ]
        .join(' ')
        .toLowerCase();

      let score = 0;

      if (answers.productType && selectedCategoryIds.includes(product.category)) {
        score += 100;
      }

      if (answers.industry && product.industries.some((ind) => ind.toLowerCase() === answers.industry!.toLowerCase())) {
        score += 20;
      }

      if (answers.storageType) {
        const storageTerm = answers.storageType.toLowerCase();
        if (text.includes(storageTerm)) score += 20;
        const storageCategoryIds = storageTypeCategoryMap[answers.storageType] || [];
        if (storageCategoryIds.includes(product.category)) score += 10;
      }

      if (answers.userCount) {
        const count = parseInt(answers.userCount, 10);
        if (product.doorCount != null) {
          if (count >= 100 && product.doorCount >= 18) score += 15;
          else if (count >= 50 && product.doorCount >= 12) score += 10;
          else if (count >= 10 && product.doorCount >= 6) score += 5;
        }
      }

      if (answers.capacity) {
        const keywords = capacityKeywordsMap[answers.capacity] || [];
        if (keywords.some((keyword) => text.includes(keyword))) score += 10;
      }

      if (answers.productType && text.includes(answers.productType.toLowerCase())) {
        score += 15;
      }

      return score;
    };

    const scored = filtered
      .map((product) => ({ product, score: scoreProduct(product) }))
      .sort((a, b) => b.score - a.score)
      .map((item) => item.product);

    let result = scored;

    if (result.length === 0 && answers.productType) {
      result = products
        .filter((p) => selectedCategoryIds.includes(p.category))
        .map((product) => ({ product, score: scoreProduct(product) }))
        .sort((a, b) => b.score - a.score)
        .map((item) => item.product);
    }

    setRecommendations(result.slice(0, 4));
    setStep(5);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setRecommendations([]);
  };

  const questions = [
    { label: 'Which industry are you from?', key: 'industry' as const, options: industryOptions },
    { label: 'How many users require storage?', key: 'userCount' as const, options: userCountOptions },
    { label: 'What type of storage do you need?', key: 'storageType' as const, options: storageTypeOptions },
    { label: 'Locker, Rack, Cabinet or Furniture?', key: 'productType' as const, options: productTypeOptions },
    { label: 'Required capacity?', key: 'capacity' as const, options: capacityOptions },
  ];

  if (step === 5) {
    const primary = recommendations[0];
    const alternatives = recommendations.slice(1);
    const category = primary ? categories.find((c) => c.id === primary.category) : null;

    return (
      <section className="py-16 lg:py-24 bg-navy-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Smart Recommendations"
            title="Your Recommended Products"
            subtitle="Based on your requirements, here are the products we recommend. Request a quote directly via WhatsApp."
          />
          <div className="max-w-5xl mx-auto">
            {primary && (
              <div className="card p-6 lg:p-8 mb-6 border-2 border-accent-300 bg-accent-50/30">
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-500 text-white text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Best Match
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                      {category?.name}
                    </span>
                    <h3 className="text-2xl font-bold text-navy-800 mt-1 mb-3">{primary.name}</h3>
                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      <p><span className="font-medium text-navy-700">Material:</span> {primary.material}</p>
                      <p><span className="font-medium text-navy-700">Size:</span> {primary.size}</p>
                      {primary.color && <p><span className="font-medium text-navy-700">Color:</span> {primary.color}</p>}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link to={`/products/${primary.slug}`} className="btn-secondary text-sm">
                        View Details
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(primary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm"
                      >
                        <MessageCircle className="w-4 h-4" fill="currentColor" stroke="none" />
                        Request Quote
                      </a>
                    </div>
                  </div>
                  <div className="aspect-[4/3] bg-white rounded-xl border border-navy-100 flex items-center justify-center p-6">
                    <img
                      src={primary.image}
                      alt={primary.name}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {alternatives.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-navy-600 uppercase tracking-wider mb-4">
                  Alternative Products
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                  {alternatives.map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
              </div>
            )}

            <div className="text-center mt-8">
              <button onClick={reset} className="btn-outline">
                <RefreshCw className="w-4 h-4" />
                Start Over
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const current = questions[step];
  const isLast = step === 4;

  return (
    <section className="py-16 lg:py-24 bg-navy-50">
      <div className="container-page">
        <SectionHeading
          eyebrow="Product Finder"
          title="Smart Product Recommendation Wizard"
          subtitle="Answer a few questions and we'll recommend the best products for your needs."
        />

        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex items-center justify-between mb-8">
            {questions.map((_, i) => (
              <div key={i} className="flex-1 flex items-center">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-colors ${
                    i <= step ? 'bg-accent-500 text-white' : 'bg-navy-100 text-navy-400'
                  }`}
                >
                  {i + 1}
                </div>
                {i < questions.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded ${i < step ? 'bg-accent-500' : 'bg-navy-100'}`} />
                )}
              </div>
            ))}
          </div>

          <div className="card p-6 lg:p-8">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-accent-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                Question {step + 1} of 5
              </span>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-navy-800 mb-6">{current.label}</h3>

            <div className="grid grid-cols-2 gap-3">
              {current.options.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setAnswer(current.key, option);
                    if (isLast) {
                      setTimeout(generateRecommendations, 200);
                    } else {
                      setTimeout(next, 150);
                    }
                  }}
                  className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                    answers[current.key] === option
                      ? 'border-accent-500 bg-accent-50 text-navy-800'
                      : 'border-navy-100 hover:border-navy-300 hover:bg-navy-50 text-navy-700'
                  }`}
                >
                  <span className="text-sm font-medium">{option}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between mt-8">
              <button
                onClick={back}
                disabled={step === 0}
                className="btn-ghost disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              {isLast ? (
                <button onClick={generateRecommendations} className="btn-primary">
                  Get Recommendations
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={next}
                  disabled={!answers[current.key]}
                  className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
