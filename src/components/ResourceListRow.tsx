import { FileText, Video, LayoutGrid as Layout, BookOpen, ChevronRight } from 'lucide-react';
import { Resource } from '../types';

interface ResourceListRowProps {
  resource: Resource;
  onClick: () => void;
  accentColor: string;
}

const iconMap = {
  PDF: FileText,
  Video: Video,
  Template: Layout,
  Guide: BookOpen,
};

const colorMap = {
  PDF: 'bg-red-50 text-red-700 border-red-200',
  Video: 'bg-blue-50 text-blue-700 border-blue-200',
  Template: 'bg-green-50 text-green-700 border-green-200',
  Guide: 'bg-amber-50 text-amber-700 border-amber-200',
};

const iconBgMap = {
  PDF: 'bg-red-100 text-red-600',
  Video: 'bg-blue-100 text-blue-600',
  Template: 'bg-green-100 text-green-600',
  Guide: 'bg-amber-100 text-amber-600',
};

export default function ResourceListRow({ resource, onClick, accentColor }: ResourceListRowProps) {
  const Icon = iconMap[resource.type];

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 px-4 py-3.5 bg-white border border-gray-200 rounded-xl text-left hover:border-gray-300 hover:shadow-sm transition-all duration-150 group"
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconBgMap[resource.type]}`}>
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${colorMap[resource.type]}`}>
            {resource.type}
          </span>
        </div>
        <p className="text-sm font-semibold text-gray-900 group-hover:text-gray-700 transition-colors truncate">
          {resource.title}
        </p>
        <p className="text-xs text-gray-500 truncate mt-0.5">{resource.description}</p>
      </div>

      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 shrink-0 transition-colors" />
    </button>
  );
}
