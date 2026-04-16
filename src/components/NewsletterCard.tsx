import { Mail, ArrowRight } from 'lucide-react';
import { Newsletter } from '../types';

interface NewsletterCardProps {
  newsletter: Newsletter;
}

export default function NewsletterCard({ newsletter }: NewsletterCardProps) {
  return (
    <div className="group bg-white border border-gray-200 rounded-xl p-5 flex items-start gap-4 hover:border-[#8B7B9E] hover:shadow-md transition-all duration-200 cursor-pointer">
      <div className="shrink-0 w-10 h-10 rounded-full bg-[#8B7B9E]/10 flex items-center justify-center">
        <Mail className="w-5 h-5 text-[#8B7B9E]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-[#8B7B9E] uppercase tracking-wide mb-0.5">{newsletter.date}</p>
        <h4 className="text-sm font-semibold text-gray-900 group-hover:text-[#8B7B9E] transition-colors mb-1 truncate">
          {newsletter.title}
        </h4>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{newsletter.description}</p>
      </div>
      <div className="shrink-0 text-gray-300 group-hover:text-[#8B7B9E] transition-colors mt-0.5">
        <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}
