import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Megaphone, MessageSquare, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import ResourceCard from '../components/ResourceCard';
import { allResources } from '../data/resources';
import { Resource } from '../types';
import { trackPageView } from '../lib/analytics';

interface SetupSuccessLayout1Props {
  onNavigateHome: () => void;
  onOpenResource: (resource: Resource) => void;
}

const goals = [
  {
    id: 1,
    title: 'Drive familiarity of Violet and Magenta across clinic team members',
    description: 'Clinics that experience a more positive response from patients often commit to a clinic wide adoption of the products. Repetition leads to adoption. Ensure everyone understands the products and the outcomes they can deliver for patients.',
    icon: BookOpen,
    accentColor: 'bg-blue-600',
    lightColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    resourceTitles: [
      'Clinical Use Cases',
      'Sample Violet Report',
      'Sample Magenta Report',
      'Research & Product Use Cases',
    ],
  },
  {
    id: 2,
    title: 'Create awareness of Violet and Magenta with your patient base',
    description: 'Get patients talking and asking about Violet and Magenta with your clinic teams.',
    icon: Megaphone,
    accentColor: 'bg-teal-600',
    lightColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    textColor: 'text-teal-700',
    resourceTitles: [
      'Social Media Templates',
      'Trifold Brochures',
      'Waiting Room TV Promo Screen',
      'WhatsApp Promotional Images',
      'Introduction to Violet (digital brochure)',
      'Introduction to Magenta (digital brochure)',
    ],
  },
  {
    id: 3,
    title: 'Equip your team members with the right talking points',
    description: 'Empower your team members to speak with confidence when discussing our products with patients.',
    icon: MessageSquare,
    accentColor: 'bg-amber-600',
    lightColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
    resourceTitles: [
      'Key Messages for Talking to Patients',
      'Violet FAQs',
      'Magenta FAQs',
      'Introduction to Violet',
      'Introduction to Magenta',
    ],
  },
  {
    id: 4,
    title: 'Educate your patients to make the most informed decision for them',
    description: 'We know that many decisions in the fertility journey require information, reflection and time. Support your patients inside and outside the clinic with key tools that provide easy to understand overviews of our products and answer frequently asked questions.',
    icon: GraduationCap,
    accentColor: 'bg-rose-600',
    lightColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    textColor: 'text-rose-700',
    resourceTitles: [
      'Introduction to Violet (digital brochure)',
      'Introduction to Magenta (digital brochure)',
      'Trifold Brochures',
      'Patient Education Videos',
      'The Other Mothers Video',
      'Sample Reports',
    ],
  },
];

export default function SetupSuccessLayout1({ onNavigateHome, onOpenResource }: SetupSuccessLayout1Props) {
  useEffect(() => {
    trackPageView('/setup-success');
  }, []);

  const [expandedGoals, setExpandedGoals] = useState<number[]>([1]);
  const [selectedProduct, setSelectedProduct] = useState<'ALL' | 'VIOLET' | 'MAGENTA'>('ALL');

  const toggleGoal = (goalId: number) => {
    setExpandedGoals(prev =>
      prev.includes(goalId)
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const getResourcesForGoal = (resourceTitles: string[]) => {
    const filtered = allResources.filter(r => resourceTitles.includes(r.title));
    if (selectedProduct === 'ALL') return filtered;
    return filtered.filter(r => r.product === selectedProduct);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <button
        onClick={onNavigateHome}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="h-5 w-5" />
        Back to home
      </button>

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Maximizing success at your clinic</h1>
        <p className="text-lg text-gray-600 max-w-3xl mb-8 leading-relaxed">
          At Future Fertility, we see our clinic partners be most successful when both clinicians and patients alike achieve a high level of awareness and understanding around our products. To help get you there, we have put together a small roadmap that outlines key steps to take across the clinic.
        </p>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Filter by product:</span>
          <div className="flex gap-2">
            {(['ALL', 'VIOLET', 'MAGENTA'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setSelectedProduct(p)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedProduct === p
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {p === 'ALL' ? 'All products' : p === 'VIOLET' ? 'Violet only' : 'Magenta only'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {goals.map((goal) => {
          const Icon = goal.icon;
          const resources = getResourcesForGoal(goal.resourceTitles);
          const isExpanded = expandedGoals.includes(goal.id);

          return (
            <div
              key={goal.id}
              className={`bg-white border rounded-xl overflow-hidden transition-all ${isExpanded ? goal.borderColor : 'border-gray-200'}`}
            >
              <button
                onClick={() => toggleGoal(goal.id)}
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`${goal.accentColor} text-white rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${goal.textColor}`}>
                      Goal {goal.id}
                    </div>
                    <h2 className="text-lg font-semibold text-gray-900 leading-snug">{goal.title}</h2>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 ml-6">
                  <span className="text-sm text-gray-500 font-medium hidden sm:block">
                    {resources.length} resource{resources.length !== 1 ? 's' : ''}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className={`px-6 pb-8 pt-2 ${goal.lightColor}`}>
                  <p className="text-gray-600 text-sm mb-6 max-w-3xl leading-relaxed">{goal.description}</p>
                  {resources.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {resources.map(resource => (
                        <ResourceCard
                          key={resource.id}
                          resource={resource}
                          onClick={() => onOpenResource(resource)}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">
                      No resources available for {selectedProduct === 'ALL' ? 'this goal' : selectedProduct}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Need more help?</h3>
        <p className="text-gray-600 mb-6">Explore all resources by product or contact our team for support.</p>
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Browse all resources
        </button>
      </div>
    </div>
  );
}
