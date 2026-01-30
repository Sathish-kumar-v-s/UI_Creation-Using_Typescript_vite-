import { useState, useCallback, lazy, Suspense, useMemo } from 'react';
import { Header } from './components/Header';
import { PageVisibilityProvider } from './contexts/PageVisibilityContext';
import './App.css';

// Lazy load Dashboard for code splitting
const Dashboard = lazy(() => import('./components/Dashboard').then(module => ({ default: module.Dashboard })));

// Loading fallback component
const PageLoader = () => <div className="p-6">Loading...</div>;

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleMenuClick = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab);
  }, []);

  // Static className - no need for memoization
  const mainClassName = 'main-content';

  // Render page content based on active tab
  const renderPageContent = useMemo(() => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Suspense fallback={<PageLoader />}>
            <Dashboard />
          </Suspense>
        );
      case 'strategy':
        return <div className="p-6">Strategies - Coming Soon</div>;
      case 'portfolio':
        return <div className="p-6">Portfolio - Coming Soon</div>;
      case 'backtest':
      case 'backtest-main':
        return <div className="p-6">BT Backtesting - Coming Soon</div>;
      case 'backtest-tv':
        return <div className="p-6">TV Backtesting - Coming Soon</div>;
      case 'orderbook':
        return <div className="p-6">Order Book - Coming Soon</div>;
      case 'position':
        return <div className="p-6">Position - Coming Soon</div>;
      case 'log':
        return <div className="p-6">Log - Coming Soon</div>;
      case 'usersettings':
        return <div className="p-6">User Settings - Coming Soon</div>;
      default:
        return null;
    }
  }, [activeTab]);

  return (
    <PageVisibilityProvider>
      <div className="app-container">
        <Header 
          onMenuClick={handleMenuClick} 
          onTabChange={handleTabChange}
          activeTab={activeTab}
          isMobileMenuOpen={mobileMenuOpen}
        />
        <main className={mainClassName}>
          {renderPageContent}
        </main>
      </div>
    </PageVisibilityProvider>
  );
}

export default App;

