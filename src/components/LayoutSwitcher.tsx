import { LayoutGrid } from 'lucide-react';

export type HomeLayout = 'A' | 'B' | 'C';

interface LayoutSwitcherProps {
  current: HomeLayout;
  onChange: (layout: HomeLayout) => void;
}

const layouts: { id: HomeLayout; label: string; description: string }[] = [
  { id: 'A', label: 'Layout A', description: 'Products first' },
  { id: 'B', label: 'Layout B', description: 'Setup first' },
  { id: 'C', label: 'Layout C', description: 'Guided flow' },
];

export default function LayoutSwitcher({ current, onChange }: LayoutSwitcherProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-3 flex flex-col gap-1.5 min-w-[180px]">
        <div className="flex items-center gap-2 px-1 pb-1.5 border-b border-gray-100 mb-0.5">
          <LayoutGrid className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Layout</span>
        </div>
        {layouts.map((layout) => (
          <button
            key={layout.id}
            onClick={() => onChange(layout.id)}
            className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left transition-colors text-sm ${
              current === layout.id
                ? 'bg-slate-900 text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className="font-medium">{layout.label}</span>
            <span className={`text-xs ${current === layout.id ? 'text-white/60' : 'text-gray-400'}`}>
              {layout.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
