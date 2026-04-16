import { useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import NewsletterCard from '../components/NewsletterCard';
import { products } from '../data/products';
import { newsletters } from '../data/resources';
import { Resource } from '../types';
import { trackPageView } from '../lib/analytics';

interface HomePageProps {
  onNavigateToProduct: (productId: 'VIOLET' | 'MAGENTA' | 'ROSE') => void;
  onOpenResource: (resource: Resource) => void;
  onNavigateToSetup: () => void;
}

export default function HomePageLayout3({ onNavigateToProduct, onOpenResource: _onOpenResource, onNavigateToSetup }: HomePageProps) {
  useEffect(() => {
    trackPageView('/');
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-indigo-50 to-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img src="/ff_logo.png" alt="Future Fertility" className="h-10" />
              <h1 className="text-3xl font-semibold text-[#8B7B9E]">Hub</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-3">
              Everything your clinic needs to successfully use VIOLET and MAGENTA — from clinical understanding to patient communication and promotion.
            </p>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Browse by product or follow a guided path to get started.
            </p>
          </div>

          <section className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Maximize success at your clinic</h2>
            <div
              onClick={onNavigateToSetup}
              className="group bg-gradient-to-br from-[#8B7B9E] to-[#6B5B7E] rounded-xl p-8 text-white hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-white text-lg font-medium leading-relaxed">
                    Steps to ensure a successful set up — train your team, educate patients and drive adoption.
                  </p>
                </div>
                <div className="shrink-0 mt-1 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 group-hover:translate-x-1 transition-all duration-200">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16 space-y-16">
        <section>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Products</h2>
            <p className="text-gray-600">Browse resources by product</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => {
                  if (product.enabled && (product.id === 'VIOLET' || product.id === 'MAGENTA')) {
                    onNavigateToProduct(product.id);
                  }
                }}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-900 mb-2">What's Happening at Future Fertility</h2>
            <p className="text-gray-600">Latest news and updates from our team</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {newsletters.map(newsletter => (
              <NewsletterCard key={newsletter.id} newsletter={newsletter} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
