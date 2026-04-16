import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Users, GraduationCap, Megaphone, ChevronDown, ChevronUp, Check, Circle } from 'lucide-react';
import ResourceCard from '../components/ResourceCard';
import { allResources } from '../data/resources';
import { Resource } from '../types';
import { trackPageView, trackEvent } from '../lib/analytics';
import { supabase } from '../lib/supabase';

interface SetupSuccessLayout2Props {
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
  },
  {
    id: 2,
    title: 'Train your team',
    description: 'Help your team communicate effectively with patients.',
    icon: Users,
    section: 'Support materials for team members',
  },
  {
    id: 3,
    title: 'Educate patients',
    description: 'Provide patients with clear, accessible information.',
    icon: GraduationCap,
    section: 'Educational materials for patients',
  },
  {
    id: 4,
    title: 'Promote in your clinic',
    description: 'Drive awareness and usage within your clinic.',
    icon: Megaphone,
    section: 'Marketing and promotional materials',
  },
];

export default function SetupSuccessLayout2({ onNavigateHome, onOpenResource }: SetupSuccessLayout2Props) {
  useEffect(() => {
    trackPageView('/setup-success');
    loadChecklist();
  }, []);

  const [expandedSteps, setExpandedSteps] = useState<number[]>([1]);
  const [selectedProduct, setSelectedProduct] = useState<'ALL' | 'VIOLET' | 'MAGENTA'>('ALL');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [sessionId] = useState(() => crypto.randomUUID());

  const loadChecklist = async () => {
    try {
      const { data } = await supabase
        .from('setup_progress')
        .select('step_id')
        .eq('session_id', sessionId)
        .eq('completed', true);

      if (data) {
        setCompletedSteps(data.map(d => d.step_id));
      }
    } catch (error) {
      console.error('Error loading checklist:', error);
    }
  };

  const toggleStepComplete = async (stepId: number) => {
    const isCompleted = completedSteps.includes(stepId);

    try {
      if (isCompleted) {
        await supabase
          .from('setup_progress')
          .delete()
          .eq('session_id', sessionId)
          .eq('step_id', stepId);

        setCompletedSteps(prev => prev.filter(id => id !== stepId));
        trackEvent('setup_step_unchecked', { step_id: stepId });
      } else {
        await supabase
          .from('setup_progress')
          .insert({
            session_id: sessionId,
            step_id: stepId,
            completed: true,
          });

        setCompletedSteps(prev => [...prev, stepId]);
        trackEvent('setup_step_completed', { step_id: stepId });
      }
    } catch (error) {
      console.error('Error updating checklist:', error);
    }
  };

  const toggleStep = (stepId: number) => {
    setExpandedSteps(prev =>
      prev.includes(stepId)
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    );
  };

  const getResourcesForStep = (section: string) => {
    const filtered = allResources.filter(r => r.section === section);
    if (selectedProduct === 'ALL') return filtered;
    return filtered.filter(r => r.product === selectedProduct);
  };

  const progressPercentage = (completedSteps.length / steps.length) * 100;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <button
        onClick={onNavigateHome}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="h-5 w-5" />
        Back to home
      </button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Set up for success in your clinic</h1>
        <p className="text-xl text-gray-600 max-w-3xl mb-6">
          Follow this step-by-step guide and track your progress as you implement VIOLET and MAGENTA.
        </p>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-[#8B7B9E] h-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <span className="text-sm font-semibold text-gray-700 min-w-[80px]">
            {completedSteps.length}/{steps.length} steps
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Filter by product:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedProduct('ALL')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedProduct === 'ALL'
                  ? 'bg-[#8B7B9E] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All products
            </button>
            <button
              onClick={() => setSelectedProduct('VIOLET')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedProduct === 'VIOLET'
                  ? 'bg-[#8B7B9E] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              VIOLET only
            </button>
            <button
              onClick={() => setSelectedProduct('MAGENTA')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedProduct === 'MAGENTA'
                  ? 'bg-[#8B7B9E] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              MAGENTA only
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const resources = getResourcesForStep(step.section);
            const isExpanded = expandedSteps.includes(step.id);
            const isCompleted = completedSteps.includes(step.id);

            return (
              <div key={step.id} className="relative">
                <div className="flex gap-4">
                  <button
                    onClick={() => toggleStepComplete(step.id)}
                    className={`relative z-10 rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0 border-4 border-white shadow-sm transition-all ${
                      isCompleted
                        ? 'bg-[#8B7B9E] text-white hover:bg-[#7B6B8E]'
                        : 'bg-white text-gray-400 hover:bg-gray-50 border-gray-300'
                    }`}
                    title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
                  >
                    {isCompleted ? (
                      <Check className="h-8 w-8" />
                    ) : (
                      <Circle className="h-8 w-8" />
                    )}
                  </button>

                  <div className="flex-1">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className={`w-full bg-white border-2 rounded-xl p-5 hover:border-[#8B7B9E] hover:shadow-md transition-all text-left group ${
                        isExpanded ? 'border-[#8B7B9E] shadow-md' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg ${isCompleted ? 'bg-[#8B7B9E]/10' : 'bg-gray-100'}`}>
                              <Icon className={`h-5 w-5 ${isCompleted ? 'text-[#8B7B9E]' : 'text-gray-600'}`} />
                            </div>
                            <h2 className={`text-xl font-semibold ${isCompleted ? 'text-[#8B7B9E]' : 'text-gray-900'}`}>
                              {step.title}
                            </h2>
                            {isCompleted && (
                              <span className="px-2 py-0.5 bg-[#8B7B9E]/10 text-[#8B7B9E] text-xs font-semibold rounded-full">
                                Completed
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm mb-2">{step.description}</p>
                          <span className="text-xs text-gray-500">
                            {resources.length} resource{resources.length !== 1 ? 's' : ''} available
                          </span>
                        </div>
                        <div className="ml-4">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5 text-[#8B7B9E]" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-400 group-hover:text-[#8B7B9E] transition-colors" />
                          )}
                        </div>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 mb-4 bg-gray-50 rounded-xl p-6 border border-gray-200">
                        {resources.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {resources.slice(0, 6).map(resource => (
                              <ResourceCard
                                key={resource.id}
                                resource={resource}
                                onClick={() => onOpenResource(resource)}
                              />
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 text-center py-8">
                            No resources available for {selectedProduct}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-12 bg-gradient-to-br from-[#8B7B9E]/5 to-white rounded-xl p-8 text-center border border-[#8B7B9E]/20">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {completedSteps.length === steps.length ? 'All set! 🎉' : 'Need more help?'}
        </h3>
        <p className="text-gray-600 mb-6">
          {completedSteps.length === steps.length
            ? "You've completed all the steps. Explore more resources or contact our team for ongoing support."
            : 'Explore all resources by product or contact our team for support.'}
        </p>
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
