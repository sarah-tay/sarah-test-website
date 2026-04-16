import { useState, useRef, useEffect } from 'react';
import { Resource } from '../types';
import SetupSuccessLayout1 from './SetupSuccessLayout1';
import SetupSuccessLayout2 from './SetupSuccessLayout2';
import SetupSuccessLayout3 from './SetupSuccessLayout3';

interface SetupSuccessPageProps {
  onNavigateHome: () => void;
  onOpenResource: (resource: Resource) => void;
}

type LayoutId = 1 | 2 | 3;

const layouts: { id: LayoutId; label: string; description: string }[] = [
  { id: 1, label: 'Layout 1', description: 'Goals with collapsible sections' },
  { id: 2, label: 'Layout 2', description: 'Step-by-step with progress tracker' },
  { id: 3, label: 'Layout 3', description: 'Minimal timeline with accordion' },
];

export default function SetupSuccessPage({ onNavigateHome, onOpenResource }: SetupSuccessPageProps) {
  const [activeLayout, setActiveLayout] = useState<LayoutId>(1);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const current = layouts.find(l => l.id === activeLayout)!;

  return (
    <div className="relative">
      {activeLayout === 1 && (
        <SetupSuccessLayout1 onNavigateHome={onNavigateHome} onOpenResource={onOpenResource} />
      )}
      {activeLayout === 2 && (
        <SetupSuccessLayout2 onNavigateHome={onNavigateHome} onOpenResource={onOpenResource} />
      )}
      {activeLayout === 3 && (
        <SetupSuccessLayout3 onNavigateHome={onNavigateHome} onOpenResource={onOpenResource} />
      )}

      <div ref={ref} className="fixed bottom-6 right-6 z-50">
        {open && (
          <div className="mb-3 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden w-64">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Switch layout</p>
            </div>
            <div className="p-2">
              {layouts.map(layout => (
                <button
                  key={layout.id}
                  onClick={() => {
                    setActiveLayout(layout.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 text-left ${
                    activeLayout === layout.id
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    activeLayout === layout.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {layout.id}
                  </span>
                  <div>
                    <div className="font-medium leading-tight">{layout.label}</div>
                    <div className={`text-xs mt-0.5 ${activeLayout === layout.id ? 'text-white/70' : 'text-gray-400'}`}>
                      {layout.description}
                    </div>
                  </div>
                  {activeLayout === layout.id && (
                    <span className="ml-auto shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                      </svg>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen(prev => !prev)}
          className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2.5 rounded-full shadow-lg transition-all duration-150 text-sm font-medium"
        >
          <span className="w-5 h-5 rounded-md bg-white/20 flex items-center justify-center text-xs font-bold">
            {activeLayout}
          </span>
          <span>{current.label}</span>
          <svg
            className={`w-3.5 h-3.5 ml-0.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
