import { FileText, Video, LayoutGrid as Layout, BookOpen } from 'lucide-react';
import { Resource } from '../types';

interface ResourceCardProps {
  resource: Resource;
  onClick: () => void;
}

const iconMap = {
  PDF: FileText,
  Video: Video,
  Template: Layout,
  Guide: BookOpen,
};

const colorMap = {
  PDF: 'bg-red-100 text-red-700 border-red-200',
  Video: 'bg-blue-100 text-blue-700 border-blue-200',
  Template: 'bg-green-100 text-green-700 border-green-200',
  Guide: 'bg-amber-100 text-amber-700 border-amber-200',
};

const bgGradientMap = {
  PDF: 'bg-gradient-to-br from-red-50 to-red-100/50',
  Video: 'bg-gradient-to-br from-blue-50 to-blue-100/50',
  Template: 'bg-gradient-to-br from-green-50 to-green-100/50',
  Guide: 'bg-gradient-to-br from-amber-50 to-amber-100/50',
};

export default function ResourceCard({ resource, onClick }: ResourceCardProps) {
  const Icon = iconMap[resource.type];

  return (
    <button
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl overflow-hidden text-left hover:border-[#8B7B9E] hover:shadow-lg transition-all duration-200 group"
    >
      <div className={`${bgGradientMap[resource.type]} h-32 flex items-center justify-center relative`}>
        <div className={`${colorMap[resource.type]} rounded-full p-4 border-2`}>
          <Icon className="w-8 h-8" />
        </div>
        <div className="absolute top-3 right-3">
          <span className={`inline-block px-3 py-1 ${colorMap[resource.type]} text-xs rounded-full font-semibold border`}>
            {resource.type}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h4 className="text-base font-semibold text-gray-900 group-hover:text-[#8B7B9E] transition-colors mb-2">
          {resource.title}
        </h4>
        <p className="text-sm text-gray-600 line-clamp-2">{resource.description}</p>
      </div>
    </button>
  );
}
