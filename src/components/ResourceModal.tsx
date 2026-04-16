import { X, ExternalLink, FileText, Video, LayoutGrid as Layout, BookOpen } from 'lucide-react';
import { Resource } from '../types';

interface ResourceModalProps {
  resource: Resource;
  onClose: () => void;
}

const iconMap = {
  PDF: FileText,
  Video: Video,
  Template: Layout,
  Guide: BookOpen,
};

const colorMap = {
  PDF: 'bg-red-50 text-red-600 border-red-200',
  Video: 'bg-blue-50 text-blue-600 border-blue-200',
  Template: 'bg-green-50 text-green-600 border-green-200',
  Guide: 'bg-amber-50 text-amber-600 border-amber-200',
};

export default function ResourceModal({ resource, onClose }: ResourceModalProps) {
  const Icon = iconMap[resource.type];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900">{resource.title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className={`${colorMap[resource.type]} rounded-lg p-3 border`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium">
                {resource.type}
              </span>
              <p className="text-sm text-gray-500 mt-1">{resource.section}</p>
            </div>
          </div>

          <p className="text-gray-700 mb-6">{resource.description}</p>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 mb-6 flex items-center justify-center min-h-[300px]">
            <div className="text-center">
              <Icon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Resource preview</p>
              <p className="text-sm text-gray-400 mt-1">
                {resource.type === 'Video' ? 'Video player' : 'Document viewer'}
              </p>
            </div>
          </div>

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
            <ExternalLink className="w-5 h-5" />
            Open full resource
          </button>
        </div>
      </div>
    </div>
  );
}
