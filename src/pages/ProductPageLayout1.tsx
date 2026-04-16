import { useEffect, useState } from 'react';
import { ChevronRight, Search, LayoutGrid, List, Video as Sidebar } from 'lucide-react';
import ResourceCard from '../components/ResourceCard';
import ResourceListRow from '../components/ResourceListRow';
import { getResourcesByProduct } from '../data/resources';
import { Resource, Section } from '../types';
import { trackPageView } from '../lib/analytics';
import { products } from '../data/products';

interface ProductPageProps {
  productId: 'VIOLET' | 'MAGENTA';
  onNavigateHome: () => void;
  onOpenResource: (resource: Resource) => void;
}

const productLogos = {
  VIOLET: '/Product_Logomark-1.png',
  MAGENTA: '/Product_Logomark-2.png',
};

type LayoutMode = 'tabs' | 'sidebar';
type DensityMode = 'grid' | 'list';

interface LayoutOption {
  id: LayoutMode;
  label: string;
  icon: React.ReactNode;
  description: string;
}

const layoutOptions: LayoutOption[] = [
  {
    id: 'tabs',
    label: 'Tabs',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="1" width="4" height="2.5" rx="1" fill="currentColor" />
        <rect x="6" y="1" width="4" height="2.5" rx="1" fill="currentColor" opacity="0.4" />
        <rect x="11" y="1" width="4" height="2.5" rx="1" fill="currentColor" opacity="0.4" />
        <rect x="1" y="5" width="14" height="10" rx="1.5" fill="currentColor" opacity="0.2" />
      </svg>
    ),
    description: 'Horizontal filter tabs',
  },
  {
    id: 'sidebar',
    label: 'Sidebar',
    icon: <Sidebar className="w-4 h-4" />,
    description: 'Sticky side navigation',
  },
];

export default function ProductPageLayout1({ productId, onNavigateHome, onOpenResource }: ProductPageProps) {
  const sections = getResourcesByProduct(productId);
  const product = products.find(p => p.id === productId);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('tabs');
  const [densityMode, setDensityMode] = useState<DensityMode>('grid');

  useEffect(() => {
    trackPageView(`/${productId.toLowerCase()}`, productId);
  }, [productId]);

  const filteredSections = sections.map(section => ({
    ...section,
    resources: section.resources.filter(resource =>
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter(section => section.resources.length > 0);

  const displaySections = selectedSection
    ? filteredSections.filter(s => s.id === selectedSection)
    : filteredSections;

  const activeColorBg = productId === 'VIOLET' ? 'bg-[#7B6BA8] text-white' : 'bg-[#C2185B] text-white';
  const activeColorText = productId === 'VIOLET' ? 'text-[#7B6BA8]' : 'text-[#C2185B]';
  const activeColorBorder = productId === 'VIOLET' ? 'border-l-[#7B6BA8]' : 'border-l-[#C2185B]';
  const activeBg = productId === 'VIOLET' ? 'bg-[#7B6BA8]/8' : 'bg-[#C2185B]/8';
  const accentColor = productId === 'VIOLET' ? '#7B6BA8' : '#C2185B';

  const SectionContent = ({ section }: { section: Section }) => (
    densityMode === 'grid' ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {section.resources.map(resource => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            onClick={() => onOpenResource(resource)}
          />
        ))}
      </div>
    ) : (
      <div className="flex flex-col gap-2">
        {section.resources.map(resource => (
          <ResourceListRow
            key={resource.id}
            resource={resource}
            accentColor={accentColor}
            onClick={() => onOpenResource(resource)}
          />
        ))}
      </div>
    )
  );

  const HeaderArea = () => (
    <div className="mb-8">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-20">
          <img src={productLogos[productId]} alt={`${productId} logo`} className="w-full h-full object-contain" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-gray-900">{productId}</h1>
          {product?.subtitle && (
            <p className="text-sm font-medium text-gray-500 mt-1">{product.subtitle}</p>
          )}
          <p className="text-lg text-gray-600 mt-1">{product?.description}</p>
        </div>
      </div>

      <div className="flex gap-3 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-300 focus:border-transparent bg-gray-50"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setDensityMode('grid')}
              title="Grid view"
              className={`flex items-center justify-center w-8 h-8 rounded-md transition-all duration-150 ${
                densityMode === 'grid'
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDensityMode('list')}
              title="List view"
              className={`flex items-center justify-center w-8 h-8 rounded-md transition-all duration-150 ${
                densityMode === 'list'
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            {layoutOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => {
                  setLayoutMode(opt.id);
                  setSelectedSection(null);
                }}
                title={opt.description}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                  layoutMode === opt.id
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {opt.icon}
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center text-sm text-gray-500 mb-8">
          <button onClick={onNavigateHome} className="hover:text-gray-700 transition-colors">
            Home
          </button>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium">{productId}</span>
        </div>

        <HeaderArea />

        {layoutMode === 'tabs' && (
          <>
            <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedSection(null)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-colors ${
                  !selectedSection
                    ? activeColorBg
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All sections
              </button>
              {sections.map(section => (
                <button
                  key={section.id}
                  onClick={() => setSelectedSection(section.id)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-colors ${
                    selectedSection === section.id
                      ? activeColorBg
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </div>

            <div className="space-y-16">
              {displaySections.map(section => (
                <section key={section.id}>
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">{section.title}</h2>
                    <p className="text-gray-600">{section.description}</p>
                  </div>
                  <SectionContent section={section} />
                </section>
              ))}
            </div>
          </>
        )}

        {layoutMode === 'sidebar' && (
          <div className="flex gap-8">
            <aside className="w-64 shrink-0">
              <div className="sticky top-6">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">Sections</p>
                <nav className="space-y-1">
                  <button
                    onClick={() => setSelectedSection(null)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 flex items-center justify-between group ${
                      !selectedSection
                        ? `${activeBg} ${activeColorText} border-l-2 ${activeColorBorder}`
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-2 border-transparent'
                    }`}
                  >
                    <span>All sections</span>
                    <span className={`text-xs rounded-full px-2 py-0.5 font-medium ${
                      !selectedSection ? `${activeColorText} bg-white/60` : 'bg-gray-100 text-gray-500'
                    }`}>
                      {filteredSections.reduce((acc, s) => acc + s.resources.length, 0)}
                    </span>
                  </button>
                  {sections.map(section => {
                    const count = filteredSections.find(s => s.id === section.id)?.resources.length ?? 0;
                    return (
                      <button
                        key={section.id}
                        onClick={() => setSelectedSection(section.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 flex items-center justify-between ${
                          selectedSection === section.id
                            ? `${activeBg} ${activeColorText} border-l-2 ${activeColorBorder}`
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-2 border-transparent'
                        } ${count === 0 ? 'opacity-40 pointer-events-none' : ''}`}
                      >
                        <span className="leading-snug">{section.title}</span>
                        <span className={`text-xs rounded-full px-2 py-0.5 font-medium shrink-0 ml-2 ${
                          selectedSection === section.id ? `${activeColorText} bg-white/60` : 'bg-gray-100 text-gray-500'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            <div className="flex-1 min-w-0 space-y-16">
              {displaySections.map(section => (
                <section key={section.id}>
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">{section.title}</h2>
                    <p className="text-gray-600">{section.description}</p>
                  </div>
                  <SectionContent section={section} />
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
