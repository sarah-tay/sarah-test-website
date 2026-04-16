import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Users, GraduationCap, Megaphone, Plus, Minus } from 'lucide-react';
import ResourceCard from '../components/ResourceCard';
import { allResources } from '../data/resources';
import { Resource } from '../types';
import { trackPageView } from '../lib/analytics';

interface SetupSuccessLayout3Props {
  onNavigateHome: () => void;
  onOpenResource: (resource: Resource) => void;
}

const steps = [
  {
    id: 1,
    title: 'Understand the product',
    description: 'Build clinical confidence using use cases and reports.',
    icon: BookOpen,
    section: 'Clinical use cases and scientific reports',
    color: 'text-blue-600 bg-blue-50',
  },
  {
    id: 2,
    title: 'Train your team',
    description: 'Help your team communicate effectively with patients.',
    icon: Users,
    section: 'Support materials for team members',
    color: 'text-green-600 bg-green-50',
  },
  {
    id: 3,
    title: 'Educate patients',
    description: 'Provide patients with clear, accessible information.',
    icon: GraduationCap,
    section: 'Educational materials for patients',
    color: 'text-amber-600 bg-amber-50',
  },
  {
    id: 4,
    title: 'Promote in your clinic',
    description: 'Drive awareness and usage within your clinic.',
    icon: Megaphone,
    section: 'Marketing and promotional materials',
    color: 'text-pink-600 bg-pink-50',
  },
];

export default function SetupSuccessLayout3({ onNavigateHome, onOpenResource }: SetupSuccessLayout3Props) {
  useEffect(() => {
    trackPageView('/setup-success');
  }, []);

  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<'ALL' | 'VIOLET' | 'MAGENTA'>('ALL');

  const toggleStep = (stepId: number) => {
    setExpandedStep(prev => prev === stepId ? null : stepId);
  };

  const getResourcesForStep = (section: string) => {
    const filtered = allResources.filter(r => r.section === section);
    if (selectedProduct === 'ALL') return filtered;
    return filtered.filter(r => r.product === selectedProduct);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <button
        onClick={onNavigateHome}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="h-5 w-5" />
        Back to home
      </button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Set up for success in your clinic</h1>
        <p className="text-lg text-gray-600 max-w-2xl mb-6">
          A streamlined path to successful VIOLET and MAGENTA implementation. Click any step to view resources.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedProduct('ALL')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedProduct === 'ALL'
                  ? 'bg-[#8B7B9E] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedProduct('VIOLET')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedProduct === 'VIOLET'
                  ? 'bg-[#8B7B9E] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              VIOLET
            </button>
            <button
              onClick={() => setSelectedProduct('MAGENTA')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedProduct === 'MAGENTA'
                  ? 'bg-[#8B7B9E] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              MAGENTA
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const resources = getResourcesForStep(step.section);
            const isExpanded = expandedStep === step.id;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.id} className="relative">
                <div className="flex gap-6">
                  <div className={`relative z-10 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 ${step.color} border-4 border-white shadow-sm`}>
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1 pb-6">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className="w-full bg-white border border-gray-200 rounded-xl p-5 hover:border-[#8B7B9E] hover:shadow-md transition-all text-left group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded">
                              Step {step.id}
                            </span>
                            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#8B7B9E] transition-colors">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                          <span className="text-xs text-gray-500">
                            {resources.length} resource{resources.length !== 1 ? 's' : ''} available
                          </span>
                        </div>
                        <div className="ml-4">
                          {isExpanded ? (
                            <Minus className="h-5 w-5 text-[#8B7B9E]" />
                          ) : (
                            <Plus className="h-5 w-5 text-gray-400 group-hover:text-[#8B7B9E] transition-colors" />
                          )}
                        </div>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 bg-gray-50 rounded-xl p-6">
                        {resources.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {resources.slice(0, 6).map(resource => (
                              <ResourceCard
                                key={resource.id}
                                resource={resource}
                                onClick={() => onOpenResource(resource)}
                              />
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 text-center py-6 text-sm">
                            No resources available for {selectedProduct}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {!isLast && !isExpanded && <div className="h-4"></div>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-12 bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 text-center border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Ready to explore more?</h3>
        <p className="text-gray-600 mb-6">Browse all resources by product for additional materials and support.</p>
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 bg-[#8B7B9E] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#7B6B8E] transition-colors"
        >
          Browse all resources
        </button>
      </div>
    </div>
  );
}
