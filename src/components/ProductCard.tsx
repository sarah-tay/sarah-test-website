import { ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const productLogos = {
  VIOLET: '/Product_Logomark-1.png',
  MAGENTA: '/Product_Logomark-2.png',
  ROSE: '/Product_Logomark-3.png',
};

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const logo = productLogos[product.id as keyof typeof productLogos];

  if (!product.enabled) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 opacity-50">
          <img src={logo} alt={`${product.name} logo`} className="w-full h-full object-contain" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-400 mb-2">{product.name}</h3>
        <p className="text-gray-400 mb-4">{product.description}</p>
        <button
          onClick={onClick}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-lg font-medium transition-colors"
        >
          Inquire
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl p-8 text-left hover:border-indigo-400 hover:shadow-lg transition-all duration-200 group"
    >
      <div className="w-16 h-16 mb-4">
        <img src={logo} alt={`${product.name} logo`} className="w-full h-full object-contain" />
      </div>
      <h3 className="text-2xl font-semibold text-gray-900 mb-1">{product.name}</h3>
      {product.subtitle && (
        <p className="text-sm font-medium text-indigo-600 mb-3">{product.subtitle}</p>
      )}
      <p className="text-gray-600 mb-6">{product.description}</p>
      <div className="flex items-center text-indigo-600 font-medium group-hover:translate-x-1 transition-transform">
        View resources
        <ArrowRight className="w-4 h-4 ml-2" />
      </div>
    </button>
  );
}
