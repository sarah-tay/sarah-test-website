import { useState } from 'react';
import Header from './components/Header';
import LayoutSwitcher, { HomeLayout } from './components/LayoutSwitcher';
import HomePageLayout2 from './pages/HomePageLayout2';
import HomePageLayout3 from './pages/HomePageLayout3';
import HomePageLayout4 from './pages/HomePageLayout4';
import SetupSuccessPage from './pages/SetupSuccessPage';
import ProductPageLayout1 from './pages/ProductPageLayout1';
import ResourceModal from './components/ResourceModal';
import { Resource } from './types';
import { trackResourceInteraction, trackProductInquiry } from './lib/analytics';

type View = 'home' | 'violet' | 'magenta' | 'setup-success';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [homeLayout, setHomeLayout] = useState<HomeLayout>('A');

  const handleNavigateHome = () => {
    setCurrentView('home');
  };

  const handleNavigateToProduct = (productId: 'VIOLET' | 'MAGENTA' | 'ROSE') => {
    if (productId === 'ROSE') {
      trackProductInquiry('ROSE');
      window.open('mailto:info@futurefertility.com?subject=Inquire about ROSE', '_blank');
    } else {
      setCurrentView(productId.toLowerCase() as View);
    }
  };

  const handleNavigateToSetup = () => {
    setCurrentView('setup-success');
  };

  const handleOpenResource = (resource: Resource) => {
    setSelectedResource(resource);
    trackResourceInteraction(
      resource.title,
      resource.type,
      resource.product,
      resource.section,
      'view'
    );
  };

  const handleCloseResource = () => {
    setSelectedResource(null);
  };

  const productProps = {
    onNavigateHome: handleNavigateHome,
    onOpenResource: handleOpenResource,
  };

  const homeProps = {
    onNavigateToProduct: handleNavigateToProduct,
    onOpenResource: handleOpenResource,
    onNavigateToSetup: handleNavigateToSetup,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onNavigateHome={handleNavigateHome} />

      {currentView === 'home' && homeLayout === 'A' && (
        <HomePageLayout2 {...homeProps} />
      )}

      {currentView === 'home' && homeLayout === 'B' && (
        <HomePageLayout3 {...homeProps} />
      )}

      {currentView === 'home' && homeLayout === 'C' && (
        <HomePageLayout4 {...homeProps} />
      )}

      {currentView === 'violet' && (
        <ProductPageLayout1 productId="VIOLET" {...productProps} />
      )}

      {currentView === 'magenta' && (
        <ProductPageLayout1 productId="MAGENTA" {...productProps} />
      )}

      {currentView === 'setup-success' && (
        <SetupSuccessPage
          onNavigateHome={handleNavigateHome}
          onOpenResource={handleOpenResource}
        />
      )}

      {selectedResource && (
        <ResourceModal
          resource={selectedResource}
          onClose={handleCloseResource}
        />
      )}

      {currentView === 'home' && (
        <LayoutSwitcher current={homeLayout} onChange={setHomeLayout} />
      )}
    </div>
  );
}

export default App;
