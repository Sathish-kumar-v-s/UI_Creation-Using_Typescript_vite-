import { memo, useState, useMemo, useCallback } from "react";
import { 
  Home, 
  Layers, 
  Activity, 
  Settings, 
  BookOpen, 
  Radio, 
  ChevronLeft, 
  ChevronRight, 
  Briefcase, 
  ClipboardList, 
  Target, 
  User, 
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Sliders,
  LineChart,
  AreaChart,
  FileText,
  Copy
} from "lucide-react";
import { Button } from "./ui/button";
import { SimpleTooltip } from "./ui/advanced-tooltip";
import { usePageVisibility } from "../contexts/PageVisibilityContext";
import { useTheme } from "../contexts/ThemeContext";

interface SubMenuItem {
  icon: any;
  label: string;
  value: string;
  visible?: boolean;
}

interface MenuItem {
  icon: any;
  label: string;
  active?: boolean;
  value?: string;
  visible: boolean;
  subItems?: SubMenuItem[];
}

interface SidebarProps {
  isOpen: boolean;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onToggle: () => void;
}

function SidebarComponent({ isOpen, activeTab, onTabChange, onToggle }: SidebarProps) {
  const { settings: pageVisibility } = usePageVisibility();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const { theme } = useTheme();
  
  // Toggle expansion of menu items with sub-items - memoized
  const toggleExpanded = useCallback((value: string) => {
    setExpandedItems(prev => {
      const newExpanded = new Set(prev);
      if (newExpanded.has(value)) {
        newExpanded.delete(value);
      } else {
        newExpanded.add(value);
      }
      return newExpanded;
    });
  }, []);

  // Memoize menu items to prevent recreation on every render
  const allMenuItems: MenuItem[] = useMemo(() => [
    { 
      icon: TrendingUp, 
      label: "Dashboard", 
      active: activeTab === "dashboard", 
      value: "dashboard",
      visible: true, // Always visible
    },
    { 
      icon: Layers, 
      label: "Strategies", 
      active: activeTab === "strategy", 
      value: "strategy",
      visible: true, // Always visible
    },
    { 
      icon: Briefcase, 
      label: "Portfolio", 
      active: activeTab === "portfolio", 
      value: "portfolio",
      visible: true, // Always visible
    },
    { 
      icon: Activity, 
      label: "Backtesting", 
      active: activeTab === "backtest" || activeTab === "backtest-portfolio" || activeTab === "backtest-main" || activeTab === "backtest-tradingview" || activeTab === "backtest-tv", 
      value: "backtest",
      visible: true, // Always visible
      subItems: [
        {
          icon: Activity,
          label: "BT Backtesting",
          value: "backtest-main",
          visible: true,
        },
        {
          icon: AreaChart,
          label: "TV Backtesting",
          value: "backtest-tv",
          visible: true,
        },
      ]
    },
    { 
      icon: ClipboardList, 
      label: "Order Book", 
      active: activeTab === "orderbook", 
      value: "orderbook",
      visible: true, // Always visible
    },
    { 
      icon: Target, 
      label: "Position", 
      active: activeTab === "position", 
      value: "position",
      visible: true, // Always visible
    },
    { 
      icon: FileText, 
      label: "Log", 
      active: activeTab === "log", 
      value: "log",
      visible: true, // Always visible
    },
    { 
      icon: User, 
      label: "User Settings", 
      active: activeTab === "usersettings", 
      value: "usersettings",
      visible: true, // Always visible
    },
  ], [activeTab]);

  // Filter menu items based on visibility - memoized
  const menuItems = useMemo(() => allMenuItems.filter(item => item.visible), [allMenuItems]);

  const handleMenuClick = useCallback((item: MenuItem) => {
    if (item.subItems && item.subItems.length > 0) {
      // If item has sub-items, toggle expansion
      if (item.value) {
        toggleExpanded(item.value);
      }
      // Also navigate to the parent if it has a value
      if (item.value && !expandedItems.has(item.value)) {
        onTabChange(item.value);
        // Auto-close sidebar on mobile after navigation
        if (window.innerWidth < 1024) {
          onToggle();
        }
      }
    } else {
      // Regular menu item, just navigate
      if (item.value) {
        onTabChange(item.value);
        // Auto-close sidebar on mobile after navigation
        if (window.innerWidth < 1024) {
          onToggle();
        }
      }
    }
  }, [expandedItems, onTabChange, onToggle]);

  const isSubItemActive = useCallback((subItemValue: string) => {
    return activeTab === subItemValue;
  }, [activeTab]);

  // Memoize sidebar style to prevent recreation
  const sidebarStyle = useMemo(() => ({
    background: theme === 'dark' 
      ? '#1c222c' 
      : 'linear-gradient(180deg, var(--us-bg-main) 0%, var(--us-bg-card) 100%)',
    borderRight: theme === 'dark' ? '1px solid var(--us-border-subtle)' : '1px solid var(--us-border)',
    borderTopRightRadius: '24px',
    borderBottomRightRadius: '24px',
    boxShadow: isOpen 
      ? (theme === 'dark' ? 'none' : '4px 0 24px rgba(0, 0, 0, 0.12), 0 0 48px rgba(0, 0, 0, 0.03)')
      : (theme === 'dark' ? 'none' : '2px 0 12px rgba(0, 0, 0, 0.08)'),
    transition: 'background 0.2s ease-in-out, background-color 0.2s ease-in-out, border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out, color 0.2s ease-in-out'
  }), [theme, isOpen]);

  // Memoize active item styles
  const activeItemStyleDark = useMemo(() => ({
    backgroundColor: '#2a3038',
    borderLeft: 'none',
    boxShadow: 'none'
  }), []);

  const activeItemStyleLight = useMemo(() => ({
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
    borderLeft: '3px solid rgba(0, 0, 0, 0.3)',
    boxShadow: '0 0 12px rgba(0, 0, 0, 0.12)'
  }), []);

  const activeSubItemStyleDark = useMemo(() => ({
    backgroundColor: '#1c222c',
    borderLeft: 'none',
    boxShadow: 'none'
  }), []);

  const activeSubItemStyleLight = useMemo(() => ({
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
    borderLeft: '2px solid rgba(0, 0, 0, 0.3)',
    boxShadow: '0 0 8px rgba(0, 0, 0, 0.10)'
  }), []);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      <aside 
        className={`fixed left-0 top-[64px] sm:top-[80px] h-[calc(100vh-64px)] sm:h-[calc(100vh-80px)] transition-[width,transform] duration-300 ease-in-out ${ 
          isOpen ? 'w-64 z-40' : 'w-0 lg:w-20 -translate-x-full lg:translate-x-0 z-40'
        }`}
        style={sidebarStyle}
      >
        <div className="flex flex-col h-full relative">
          {/* Gradient overlay - only in light mode */}
          {theme === 'light' && (
            <div 
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                // Neutral subtle overlay in light mode (no blue)
                background: 'radial-gradient(circle at top, rgba(0, 0, 0, 0.04) 0%, transparent 70%)'
              }}
            />
          )}
          
          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto py-6 custom-scrollbar relative z-10">
            {/* Navigation */}
            <div className={isOpen ? "px-3" : "px-0"}>
              {!isOpen && <div className="h-2" />}
              <div className="space-y-1">
                {menuItems.map((item) => (
                  <div key={item.label}>
                    {/* Main menu item */}
                    <SimpleTooltip
                      content={item.label}
                      side="right"
                      disabled={isOpen}
                    >
                      <Button
                        variant="ghost"
                        onClick={() => handleMenuClick(item)}
                        className={`w-full ${isOpen ? 'justify-start gap-3 px-3' : 'justify-center px-0'} h-12 transition-all duration-200 group relative overflow-hidden ${
                          item.active
                            ? (theme === 'dark' ? 'text-white' : 'text-gray-900')
                            : (theme === 'dark' ? 'text-gray-600 dark:text-neutral-400 hover:text-white' : 'text-gray-600 hover:text-gray-900')
                        }`}
                        style={item.active ? (theme === 'dark' ? activeItemStyleDark : activeItemStyleLight) : {}}
                      >
                        {/* Active indicator glow - only in light mode */}
                        {item.active && theme === 'light' && (
                          <div 
                            className="absolute inset-0 opacity-40"
                            style={{
                              // Neutral active highlight in light mode (no blue)
                              background: 'linear-gradient(90deg, rgba(0, 0, 0, 0.05) 0%, transparent 100%)'
                            }}
                          />
                        )}
                        
                        {/* Hover effect */}
                        <div 
                          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                            theme === 'dark' 
                              ? '' 
                              : ''
                          }`}
                          style={
                            theme === 'dark' 
                              ? { backgroundColor: '#2a3038' } 
                              // Light mode: slightly darker neutral hover background
                              : { backgroundColor: 'rgba(0, 0, 0, 0.08)' }
                          }
                        />
                        
                        <item.icon 
                          className={`h-5 w-5 shrink-0 relative z-10 transition-all duration-200 ${
                            item.active 
                              ? ''
                              : 'group-hover:scale-110'
                          }`} 
                        />
                        {isOpen && (
                          <>
                            <span className="flex-1 text-left font-['Inter'] font-medium relative z-10">{item.label}</span>
                            {item.subItems && item.subItems.length > 0 && (
                              <span className="shrink-0 relative z-10">
                                {expandedItems.has(item.value || '') ? (
                                  <ChevronUp className="h-4 w-4 transition-transform" />
                                ) : (
                                  <ChevronDown className="h-4 w-4 transition-transform" />
                                )}
                              </span>
                            )}
                          </>
                        )}
                      </Button>
                    </SimpleTooltip>

                    {/* Sub-menu items */}
                    {isOpen && item.subItems && expandedItems.has(item.value || '') && (
                      <div className="ml-4 mt-1 space-y-1 pl-2 relative">
                        {/* Animated border - only in light mode */}
                        {theme === 'light' && (
                          <div 
                            className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                            style={{
                              // Neutral subtle border in light mode
                              background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.04) 100%)',
                              boxShadow: '0 0 4px rgba(0, 0, 0, 0.06)'
                            }}
                          />
                        )}
                        {item.subItems.filter(subItem => subItem.visible !== false).map((subItem) => (
                          <SimpleTooltip
                            key={subItem.value}
                            content={subItem.label}
                            side="right"
                            disabled={isOpen}
                          >
                            <Button
                              variant="ghost"
                              onClick={() => {
                                onTabChange(subItem.value);
                                // Auto-close sidebar on mobile after navigation
                                if (window.innerWidth < 1024) {
                                  onToggle();
                                }
                              }}
                              className={`w-full justify-start gap-2 px-3 h-10 transition-all duration-200 text-sm group relative overflow-hidden ${
                                isSubItemActive(subItem.value)
                                  ? (theme === 'dark' ? 'text-white' : 'text-gray-900')
                                  : (theme === 'dark' ? 'text-gray-600 dark:text-neutral-400 hover:text-white' : 'text-gray-600 hover:text-gray-900')
                              }`}
                              style={isSubItemActive(subItem.value) ? (theme === 'dark' ? activeSubItemStyleDark : activeSubItemStyleLight) : {}}
                            >
                              {/* Hover effect */}
                              <div 
                                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ${theme === 'dark' ? '' : ''}`}
                                style={
                                  theme === 'dark' 
                                    ? { backgroundColor: '#2a3038' } 
                                    // Light mode: slightly darker neutral hover for sub-items
                                    : { backgroundColor: 'rgba(0, 0, 0, 0.08)' }
                                }
                              />
                              
                              <subItem.icon className={`h-4 w-4 shrink-0 relative z-10 transition-all duration-200 ${isSubItemActive(subItem.value) ? '' : 'group-hover:scale-110'}`} />
                              <span className="flex-1 text-left font-['Inter'] relative z-10">{subItem.label}</span>
                            </Button>
                          </SimpleTooltip>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Toggle button at bottom */}
          <div 
            className="border-t p-3 relative z-10"
            style={{
              borderColor: theme === 'dark' ? 'var(--us-border-subtle)' : 'var(--us-border)',
              // Light mode: neutral subtle background, matching the rest of the sidebar
              background: theme === 'light' ? 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.02) 100%)' : 'transparent',
              transition: 'background 0.3s ease-in-out, border-color 0.3s ease-in-out'
            }}
          >
            <SimpleTooltip
              content={isOpen ? "Collapse sidebar" : "Expand sidebar"}
              side="right"
              disabled={isOpen}
            >
              <Button
                variant="ghost"
                onClick={onToggle}
                className={`w-full ${isOpen ? 'justify-start gap-3 px-3' : 'justify-center px-0'} h-12 group relative overflow-hidden transition-all duration-200`}
                style={{
                  color: theme === 'dark' ? 'var(--us-text-secondary)' : '#4B5563', // gray-600 in light mode
                  transition: 'color 0.3s ease-in-out'
                }}
              >
                {/* Hover effect */}
                <div 
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                    theme === 'dark' 
                      ? '' 
                      : ''
                  }`}
                  style={
                    theme === 'dark' 
                      ? { backgroundColor: '#2a3038' } 
                      // Light mode: same neutral hover as menu items
                      : { backgroundColor: 'rgba(0, 0, 0, 0.08)' }
                  }
                />
                
                {isOpen ? (
                  <ChevronLeft className={`h-5 w-5 shrink-0 relative z-10 transition-all duration-200 ${theme === 'light' ? 'group-hover:scale-110 group-hover:text-gray-900' : ''}`} />
                ) : (
                  <ChevronRight className={`h-5 w-5 shrink-0 relative z-10 transition-all duration-200 ${theme === 'light' ? 'group-hover:scale-110 group-hover:text-gray-900' : ''}`} />
                )}
                
                {isOpen && <span className={`relative z-10 font-['Inter'] text-sm transition-colors ${theme === 'light' ? 'group-hover:text-gray-900' : ''}`}>Collapse</span>}
              </Button>
            </SimpleTooltip>
          </div>
        </div>
      </aside>
    </>
  );
}

export const Sidebar = memo(SidebarComponent);