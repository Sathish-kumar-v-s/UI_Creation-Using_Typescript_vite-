import { memo, useMemo } from "react";
import { useTheme } from "../contexts/ThemeContext";

// Constants moved outside component to prevent recreation
const TRANSITION_STYLE = 'background-color 0.3s ease-in-out, background 0.3s ease-in-out, color 0.3s ease-in-out, border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out';
const CARD_TRANSITION = 'background-color 0.3s ease-in-out, background 0.3s ease-in-out, border-color 0.3s ease-in-out, color 0.3s ease-in-out';
const COLOR_TRANSITION = 'color 0.3s ease-in-out';

function DashboardComponent() {
  const { theme } = useTheme();

  // Combined styles to reduce useMemo calls
  const containerStyle = useMemo(() => ({
    backgroundColor: theme === 'dark' ? '#1c222c' : '#ffffff',
    transition: TRANSITION_STYLE
  }), [theme]);

  const cardStyle = useMemo(() => ({
    background: theme === 'dark' ? '#1c222c' : '#ffffff',
    borderColor: theme === 'dark' ? 'var(--us-border-subtle)' : 'rgb(229, 231, 235)',
    transition: CARD_TRANSITION
  }), [theme]);

  const heroTextStyle = useMemo(() => ({
    fontSize: 'clamp(24px, 6vw, 44px)',
    fontFamily: "'Koulen', sans-serif",
    fontWeight: 400,
    lineHeight: '110%',
    letterSpacing: '1.5px',
    color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
    textTransform: 'uppercase',
    transition: COLOR_TRANSITION
  }), [theme]);

  return (
    <div 
      className="w-full flex flex-col px-3 sm:px-6 pt-6 sm:pt-8 pb-4 sm:pb-6 min-h-full"
      style={containerStyle}
    >
      {/* Floating Hero Text - Centered */}
      <div className="mb-4 sm:mb-8 text-center px-2 flex-shrink-0">
        <h1 
          className="transition-[color] duration-200 ease-in-out"
          style={heroTextStyle}
        >
          Trading smarter, faster, and beyond.
        </h1>
      </div>

      {/* Stats Grid - Floating Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 flex-shrink-0 mb-4 sm:mb-6">
        {/* Total P&L Card */}
        <div 
          className="rounded-xl border transition-[background-color,background,border-color,color] duration-200 ease-in-out p-5"
          style={cardStyle}
        >
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-['Inter']">Total P&L (Today)</p>
          <p className="text-3xl text-gray-900 dark:text-white mb-1 font-['Inter']">₹0</p>
          <p className="text-sm text-green-600 dark:text-green-400 font-['Inter']">+0%</p>
        </div>

        {/* Active Positions Card */}
        <div 
          className="rounded-xl border transition-[background-color,background,border-color,color] duration-200 ease-in-out p-5"
          style={cardStyle}
        >
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-['Inter']">Active Positions</p>
          <p className="text-3xl text-gray-900 dark:text-white mb-1 font-['Inter']">0</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-['Inter']">0 pending orders</p>
        </div>

        {/* Available Margin Card */}
        <div 
          className="rounded-xl border transition-[background-color,background,border-color,color] duration-200 ease-in-out p-5"
          style={cardStyle}
        >
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-['Inter']">Available Margin</p>
          <p className="text-3xl text-gray-900 dark:text-white mb-1 font-['Inter']">₹0</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-['Inter']">of ₹0</p>
        </div>

        {/* Running Strategies Card */}
        <div 
          className="rounded-xl border transition-[background-color,background,border-color,color] duration-200 ease-in-out p-5"
          style={cardStyle}
        >
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-['Inter']">Running Strategies</p>
          <p className="text-3xl text-gray-900 dark:text-white mb-1 font-['Inter']">0</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-['Inter']">Ready for deployment</p>
        </div>
      </div>

    </div>
  );
}

export const Dashboard = memo(DashboardComponent);