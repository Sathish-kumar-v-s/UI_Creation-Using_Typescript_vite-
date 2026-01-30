import { memo, useState, useCallback, useMemo } from "react";
import { Search, User, Settings, LogOut, ChevronDown, Moon, Sun, Menu, X, TrendingUp, Layers, Activity, Briefcase, ClipboardList, Target, FileText, AreaChart, ChevronUp } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { SimpleTooltip } from "./ui/advanced-tooltip";
import logoLight from "../assets/logo-light.png.png";
import logoDark from "../assets/logo-dark.png.png";
import { useTheme } from "../contexts/ThemeContext";

// Constants moved outside component to prevent recreation
const HEADER_TRANSITION = 'background 0.3s ease-in-out, background-color 0.3s ease-in-out, border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out, color 0.3s ease-in-out';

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

interface HeaderProps {
  onMenuClick: () => void;
  onTabChange?: (tab: string) => void;
  activeTab?: string;
  isMobileMenuOpen?: boolean;
}

function HeaderComponent({ onMenuClick, onTabChange, activeTab = 'dashboard', isMobileMenuOpen = false }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  // Menu items from Sidebar
  const menuItems: MenuItem[] = useMemo(() => [
    { 
      icon: TrendingUp, 
      label: "Dashboard", 
      active: activeTab === "dashboard", 
      value: "dashboard",
      visible: true,
    },
    { 
      icon: Layers, 
      label: "Strategies", 
      active: activeTab === "strategy", 
      value: "strategy",
      visible: true,
    },
    { 
      icon: Briefcase, 
      label: "Portfolio", 
      active: activeTab === "portfolio", 
      value: "portfolio",
      visible: true,
    },
    { 
      icon: Activity, 
      label: "Backtesting", 
      active: activeTab === "backtest" || activeTab === "backtest-portfolio" || activeTab === "backtest-main" || activeTab === "backtest-tradingview" || activeTab === "backtest-tv", 
      value: "backtest",
      visible: true,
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
      visible: true,
    },
    { 
      icon: Target, 
      label: "Position", 
      active: activeTab === "position", 
      value: "position",
      visible: true,
    },
    { 
      icon: FileText, 
      label: "Log", 
      active: activeTab === "log", 
      value: "log",
      visible: true,
    },
    { 
      icon: User, 
      label: "User Settings", 
      active: activeTab === "usersettings", 
      value: "usersettings",
      visible: true,
    },
  ], [activeTab]);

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

  const handleNavClick = useCallback((item: MenuItem) => {
    if (item.subItems && item.subItems.length > 0) {
      toggleExpanded(item.value || '');
    } else {
      if (item.value) {
        onTabChange?.(item.value);
        // Close mobile menu after navigation
        onMenuClick();
      }
    }
  }, [onTabChange, toggleExpanded, onMenuClick]);

  const handleSubNavClick = useCallback((value: string) => {
    onTabChange?.(value);
    onMenuClick(); // Close mobile menu after navigation
  }, [onTabChange, onMenuClick]);

  // Memoize header style to prevent recreation
  const headerStyle = useMemo(() => ({
    backgroundColor: theme === 'dark' ? '#1c222c' : '#ffffff',
    borderBottom: theme === 'dark' ? '1px solid var(--us-border-subtle)' : '1px solid var(--us-border)',
    borderBottomLeftRadius: '24px',
    borderBottomRightRadius: '24px',
    boxShadow: 'none',
    transition: HEADER_TRANSITION
  }), [theme]);

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-[100] overflow-visible"
      style={headerStyle}
    >
      
      <div className="w-full px-3 sm:px-6 py-3 sm:py-4 relative z-10">
        <div className="flex 2xl:grid 2xl:grid-cols-[1fr_auto_1fr] items-center justify-between 2xl:justify-normal gap-2 sm:gap-4 relative">
          {/* Left: Logo */}
          <div className="flex items-center gap-2 sm:gap-3 z-10">
            {/* Logo */}
            <div className="w-32 sm:w-40 h-10 sm:h-12 flex items-center justify-start relative">
              <img 
                src={theme === 'dark' ? logoDark : logoLight} 
                alt="MARVELQUANT" 
                className="h-full w-full object-contain object-left transition-all duration-300 ease-in-out"
                loading="eager"
                decoding="async"
                style={{ 
                  filter: theme === 'light' ? 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1))' : 'none'
                }}
              />
            </div>
          </div>

          {/* Navigation Items - Desktop Only */}
          <nav className="hidden 2xl:flex items-center gap-1 flex-1 justify-center px-4 min-w-0 z-0">
            {menuItems.map((item) => (
              <div key={item.value} className="relative flex-shrink-0">
                {item.subItems && item.subItems.length > 0 ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        onClick={() => handleNavClick(item)}
                        className="h-10 px-3 gap-2 group relative overflow-hidden transition-all duration-200"
                        style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                      >
                        {/* Hover effect */}
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                          theme === 'dark' ? 'bg-[#2a3038]' : 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
                        }`} />
                        <item.icon className={`h-4 w-4 shrink-0 relative z-10 transition-all duration-200 ${theme === 'dark' ? 'text-white' : ''}`} style={theme === 'light' ? { color: '#1f1f1f' } : {}} />
                        <span className={`font-['Inter'] font-medium text-sm relative z-10 ${theme === 'dark' ? 'text-white' : ''}`} style={theme === 'light' ? { color: '#1f1f1f' } : {}}>{item.label}</span>
                        <ChevronDown className={`h-3 w-3 shrink-0 relative z-10 ${theme === 'dark' ? 'text-white' : ''}`} style={theme === 'light' ? { color: '#1f1f1f' } : {}} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent 
                      className="bg-white dark:bg-[#1c222c] border-gray-300 dark:border-[rgba(255,255,255,0.03)] text-gray-900 dark:text-white z-[200]"
                      sideOffset={5}
                      align="start"
                    >
                      {item.subItems.filter(subItem => subItem.visible !== false).map((subItem) => (
                        <DropdownMenuItem
                          key={subItem.value}
                          className="focus:bg-gray-50 dark:focus:bg-white/10 focus:text-gray-900 dark:focus:text-white font-['Inter'] cursor-pointer"
                          onClick={() => onTabChange?.(subItem.value)}
                        >
                          <subItem.icon className="mr-2 h-4 w-4" />
                          {subItem.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button
                    variant="ghost"
                    onClick={() => handleNavClick(item)}
                    className="h-10 px-3 gap-2 group relative overflow-hidden transition-all duration-200"
                    style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                  >
                    {/* Hover effect */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                      theme === 'dark' ? 'bg-[#2a3038]' : 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
                    }`} />
                    <item.icon className={`h-4 w-4 shrink-0 relative z-10 transition-all duration-200 ${theme === 'dark' ? 'text-white' : ''}`} style={theme === 'light' ? { color: '#1f1f1f' } : {}} />
                    <span className={`font-['Inter'] font-medium text-sm relative z-10 ${theme === 'dark' ? 'text-white' : ''}`} style={theme === 'light' ? { color: '#1f1f1f' } : {}}>{item.label}</span>
                  </Button>
                )}
              </div>
            ))}
          </nav>

          {/* Right: Action Buttons */}
          <div className="flex items-center justify-end gap-1 sm:gap-2 md:gap-3 z-10">
            {/* Search Icon - Mobile Only */}
            {!isMobileSearchOpen ? (
              <SimpleTooltip 
                content="Search for stocks, strategies, technical indicators" 
                side="bottom"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileSearchOpen(true)}
                  className="2xl:hidden relative h-9 w-9 group overflow-hidden transition-all duration-200"
                >
                  {/* Hover effect */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                    theme === 'dark' ? 'bg-[#2a3038]' : 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
                  }`} />
                  
                  <Search 
                    className={`h-4 w-4 relative z-10 transition-all duration-200 group-hover:scale-110 ${
                    theme === 'dark' 
                      ? 'text-white group-hover:text-white'
                        : 'group-hover:text-blue-500'
                    }`}
                    style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                  />
                </Button>
              </SimpleTooltip>
            ) : (
              /* Mobile Search Input - Expanded */
              <div className="2xl:hidden relative w-full max-w-[200px]">
                <div className="relative w-full h-9">
                  {/* Search Icon */}
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
                    <Search className={`h-4 w-4 transition-all duration-200 ${
                      theme === 'dark'
                        ? 'text-white'
                        : 'text-gray-400'
                    }`} />
                  </div>
                  
                  <Input 
                    placeholder="Search..." 
                    autoFocus
                    className={`pl-9 pr-8 h-9 rounded-lg transition-all duration-300 font-['Inter'] text-sm relative focus-visible:ring-0 focus-visible:ring-offset-0 ${
                      theme === 'dark'
                        ? 'text-white placeholder:text-gray-400'
                        : 'text-gray-900 placeholder:text-gray-500'
                    }`}
                    style={{
                      background: theme === 'dark' 
                        ? '#1c222c' 
                        : 'linear-gradient(135deg, var(--us-bg-card) 0%, var(--us-bg-main) 100%)',
                      border: '1px solid var(--us-border)',
                      boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.05)',
                      transition: 'background 0.3s ease-in-out, border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out'
                    }}
                    onBlur={() => setTimeout(() => setIsMobileSearchOpen(false), 200)}
                    onFocus={(e) => {
                      e.target.style.border = '1px solid var(--us-border)';
                      e.target.style.boxShadow = 'inset 0 2px 8px rgba(0, 0, 0, 0.05)';
                      e.target.style.outline = 'none';
                    }}
                  />
                  
                  {/* Close button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileSearchOpen(false)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                  >
                    <X 
                      className={`h-4 w-4 ${theme === 'dark' ? 'text-white' : ''}`}
                      style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                    />
                  </Button>
                </div>
              </div>
            )}

            {/* Search Bar - Desktop Only */}
            <div className="hidden 2xl:flex items-center">
              <div 
                className="relative overflow-hidden transition-all duration-500 ease-in-out"
                style={{ 
                  width: isSearchExpanded ? '384px' : '44px',
                  height: '44px'
                }}
              >
                {!isSearchExpanded ? (
                  // Collapsed state - only show icon
                  <SimpleTooltip 
                    content="Search for stocks, strategies, technical indicators, chart patterns, and more" 
                    side="bottom"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsSearchExpanded(true)}
                      className="absolute inset-0 h-11 w-11 group transition-all duration-300"
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      {/* Hover effect */}
                      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                        theme === 'dark' ? 'bg-[#2a3038]' : 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
                      }`} />
                      
                      <Search 
                        className={`h-5 w-5 relative z-10 transition-all duration-200 group-hover:scale-110 ${
                        theme === 'dark' 
                          ? 'text-white group-hover:text-white'
                            : 'group-hover:text-blue-500'
                        }`}
                        style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                      />
                    </Button>
                  </SimpleTooltip>
                ) : (
                  // Expanded state - show full search bar (no tooltip)
                  <div className="relative w-full h-full group">
                    {/* Search Icon */}
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                      <Search 
                        className={`h-5 w-5 transition-all duration-200 ${
                        theme === 'dark'
                          ? 'text-white'
                            : ''
                        }`}
                        style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                      />
                    </div>
                    
                    <Input 
                      placeholder="Search stocks, strategies, indicators..." 
                      autoFocus
                      className={`pl-12 pr-4 h-11 rounded-xl transition-all duration-300 font-['Inter'] relative focus-visible:ring-0 focus-visible:ring-offset-0 ${
                        theme === 'dark'
                          ? 'text-white placeholder:text-gray-400'
                          : 'text-gray-900 placeholder:text-gray-500'
                      }`}
                      style={{
                        background: theme === 'dark' 
                          ? '#1c222c' 
                          : 'linear-gradient(135deg, var(--us-bg-card) 0%, var(--us-bg-main) 100%)',
                        border: '1px solid var(--us-border)',
                        boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.05)',
                        transition: 'background 0.3s ease-in-out, border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out'
                      }}
                      onBlur={() => setTimeout(() => setIsSearchExpanded(false), 200)}
                      onFocus={(e) => {
                        e.target.style.border = '1px solid var(--us-border)';
                        e.target.style.boxShadow = 'inset 0 2px 8px rgba(0, 0, 0, 0.05)';
                        e.target.style.outline = 'none';
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Theme Toggle */}
            <SimpleTooltip 
              content={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} 
              side="bottom"
            >
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleTheme}
                className="relative h-9 w-9 sm:h-11 sm:w-11 group overflow-hidden transition-all duration-200"
              >
                {/* Hover effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                  theme === 'dark' ? 'bg-[#2a3038]' : 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
                }`} />
                
                {theme === 'dark' ? (
                  <Moon className="h-4 w-4 sm:h-5 sm:w-5 relative z-10 transition-all duration-200 group-hover:scale-110 text-white" />
                ) : (
                  <Sun 
                    className="h-4 w-4 sm:h-5 sm:w-5 relative z-10 transition-all duration-200 group-hover:scale-110 group-hover:text-amber-500 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                    style={{ color: '#1f1f1f' }}
                  />
                )}
              </Button>
            </SimpleTooltip>

            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="h-9 sm:h-10 gap-1 sm:gap-2 group relative overflow-hidden transition-all duration-200 dark:text-white px-2 sm:px-3"
                  style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                >
                  {/* Hover effect */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                    theme === 'dark' ? 'bg-[#2a3038]' : 'bg-gradient-to-br from-white/5 to-white/10'
                  }`} />
                  
                  <Avatar className="h-7 w-7 sm:h-8 sm:w-8 border-2 border-black dark:border-white relative z-10 transition-all duration-200 group-hover:scale-105">
                    <AvatarFallback 
                      className="text-black dark:text-white font-medium text-xs sm:text-sm"
                      style={{
                        backgroundColor: theme === 'dark' ? '#1c222c' : 'white'
                      }}
                    >
                      CM
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline font-['Inter'] relative z-10 font-medium text-sm">Captain Marvel</span>
                  <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 relative z-10 transition-transform duration-200 group-hover:translate-y-[0.125rem]" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                className="bg-white dark:bg-[#1c222c] border-gray-300 dark:border-[rgba(255,255,255,0.03)] text-gray-900 dark:text-white w-56 z-[200]"
                sideOffset={5}
                align="end"
              >
                <DropdownMenuLabel className="text-gray-600 dark:text-white font-['Inter']">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-300 dark:bg-[rgba(255,255,255,0.03)]" />
                <DropdownMenuItem className="focus:bg-gray-50 dark:focus:bg-white/10 focus:text-gray-900 dark:focus:text-white font-['Inter']">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="focus:bg-gray-50 dark:focus:bg-white/10 focus:text-gray-900 dark:focus:text-white font-['Inter'] cursor-pointer"
                  onClick={() => onTabChange?.('settings')}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-300 dark:bg-[rgba(255,255,255,0.03)]" />
                <DropdownMenuItem className="focus:bg-red-50 dark:focus:bg-red-500/10 focus:text-red-600 dark:focus:text-red-400 font-['Inter']">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Hamburger Menu - Mobile Only (Last Element) */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="2xl:hidden relative h-9 w-9 sm:h-10 sm:w-10 group overflow-hidden transition-all duration-200 flex-shrink-0"
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg ${
                theme === 'dark' ? 'bg-[#2a3038]' : 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
              }`} />
              {isMobileMenuOpen ? (
                <X 
                  className={`h-4 w-4 sm:h-5 sm:w-5 relative z-10 transition-all duration-200 ${
                    theme === 'dark'
                      ? 'text-white group-hover:text-white'
                      : 'group-hover:text-blue-500'
                  }`}
                  style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                />
              ) : (
                <Menu 
                  className={`h-4 w-4 sm:h-5 sm:w-5 relative z-10 transition-all duration-200 ${
                    theme === 'dark'
                      ? 'text-white group-hover:text-white'
                      : 'group-hover:text-blue-500'
                  }`}
                  style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div 
        className={`fixed left-0 top-[64px] sm:top-[80px] h-[calc(100vh-64px)] sm:h-[calc(100vh-80px)] w-64 z-[90] transition-transform duration-300 ease-in-out 2xl:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          backgroundColor: theme === 'dark' ? '#1c222c' : '#ffffff',
          borderRight: theme === 'dark' ? '1px solid var(--us-border-subtle)' : '1px solid var(--us-border)',
          boxShadow: 'none',
          transition: 'background-color 0.3s ease-in-out, border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out, color 0.3s ease-in-out'
        }}
      >
        <div className="flex flex-col h-full relative">
          
          <div className="flex-1 overflow-y-auto py-6 custom-scrollbar relative z-10">
            <div className="px-3">
              <div className="space-y-1">
                {menuItems.map((item) => (
                  <div key={item.label}>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavClick(item)}
                      className={`w-full justify-start gap-3 px-3 h-12 transition-all duration-200 group relative overflow-hidden ${
                        theme === 'dark' ? 'text-white hover:bg-[#2a3038]' : 'hover:text-gray-900'
                      }`}
                      style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                    >
                      <div 
                        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300`}
                        style={
                          theme === 'dark' 
                            ? { backgroundColor: '#2a3038' } 
                            : { backgroundColor: 'rgba(0, 0, 0, 0.08)' }
                        }
                      />
                      <item.icon className="h-5 w-5 shrink-0 relative z-10" />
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
                    </Button>

                    {/* Sub-menu items */}
                    {item.subItems && expandedItems.has(item.value || '') && (
                      <div className="ml-4 mt-1 space-y-1 pl-2">
                        {item.subItems.filter(subItem => subItem.visible !== false).map((subItem) => (
                          <Button
                            key={subItem.value}
                            variant="ghost"
                            onClick={() => handleSubNavClick(subItem.value)}
                            className={`w-full justify-start gap-2 px-3 h-10 transition-all duration-200 text-sm group relative overflow-hidden ${
                              theme === 'dark' ? 'text-white hover:bg-[#2a3038]' : 'hover:text-gray-900'
                            }`}
                            style={theme === 'light' ? { color: '#1f1f1f' } : {}}
                          >
                            <div 
                              className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300`}
                              style={
                                theme === 'dark' 
                                  ? { backgroundColor: '#2a3038' } 
                                  : { backgroundColor: 'rgba(0, 0, 0, 0.08)' }
                              }
                            />
                            <subItem.icon className="h-4 w-4 shrink-0 relative z-10" />
                            <span className="flex-1 text-left font-['Inter'] relative z-10">{subItem.label}</span>
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed top-[64px] sm:top-[80px] left-0 right-0 bottom-0 bg-black/50 z-[85] 2xl:hidden"
          onClick={onMenuClick}
        />
      )}
    </header>
  );
}

export const Header = memo(HeaderComponent);