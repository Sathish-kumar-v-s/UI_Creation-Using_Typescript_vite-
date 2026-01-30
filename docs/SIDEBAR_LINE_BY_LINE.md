# Sidebar.tsx: Complete Line-by-Line Explanation

This document explains **every single line** of `Sidebar.tsx`, including all React hooks, TypeScript types, and logic.

---

## File Structure Overview

```tsx
Sidebar.tsx
├── Imports (Lines 1-27)
├── Type Definitions (Lines 29-50)
├── Component Function (Lines 52-428)
│   ├── Hooks & State (Lines 53-68)
│   ├── Menu Items Definition (Lines 71-142)
│   ├── Event Handlers (Lines 147-175)
│   ├── Style Memoization (Lines 178-213)
│   └── JSX Rendering (Lines 215-427)
└── Export (Line 431)
```

---

## Section 1: Imports (Lines 1-27)

```tsx
import { memo, useState, useEffect, useMemo, useCallback } from "react";
```

**Explanation:**
- `memo`: React optimization - prevents re-renders if props haven't changed
- `useState`: Creates local state variables
- `useEffect`: Runs side effects (not used in this file, but imported)
- `useMemo`: Caches computed values to avoid recalculation
- `useCallback`: Caches functions to avoid recreation

```tsx
import { 
  Home, Layers, Activity, Settings, BookOpen, Radio, 
  ChevronLeft, ChevronRight, Briefcase, ClipboardList, 
  Target, User, ChevronDown, ChevronUp, TrendingUp,
  Sliders, LineChart, AreaChart, FileText, Copy
} from "lucide-react";
```

**Explanation:**
- Imports icon components from `lucide-react` library
- These are React components that render SVG icons
- Used to display icons next to menu items

```tsx
import { Button } from "./ui/button";
import { SimpleTooltip } from "./ui/advanced-tooltip";
```

**Explanation:**
- Imports reusable UI components from your `ui` folder
- `Button`: Styled button component
- `SimpleTooltip`: Tooltip component for hover hints

```tsx
import { usePageVisibility } from "../contexts/PageVisibilityContext";
import { useTheme } from "../contexts/ThemeContext";
```

**Explanation:**
- Imports custom hooks to access global context
- `usePageVisibility`: Gets page visibility settings (future feature)
- `useTheme`: Gets current theme ('light' or 'dark')

---

## Section 2: Type Definitions (Lines 29-50)

```tsx
interface SubMenuItem {
  icon: any;
  label: string;
  value: string;
  visible?: boolean;
}
```

**Explanation:**
- TypeScript interface defining structure of sub-menu items
- `icon: any`: The icon component (from lucide-react)
- `label: string`: Display text (e.g., "BT Backtesting")
- `value: string`: Unique identifier (e.g., "backtest-main")
- `visible?: boolean`: Optional flag to show/hide (defaults to true if undefined)

```tsx
interface MenuItem {
  icon: any;
  label: string;
  active?: boolean;
  value?: string;
  visible: boolean;
  subItems?: SubMenuItem[];
}
```

**Explanation:**
- TypeScript interface for main menu items
- `icon: any`: Icon component
- `label: string`: Display text (e.g., "Dashboard")
- `active?: boolean`: Whether this item is currently selected (optional)
- `value?: string`: Unique identifier (optional, for navigation)
- `visible: boolean`: Whether to show this item (required)
- `subItems?: SubMenuItem[]`: Optional array of sub-menu items

```tsx
interface SidebarProps {
  isOpen: boolean;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onToggle: () => void;
}
```

**Explanation:**
- Props that Sidebar receives from parent (App.tsx)
- `isOpen: boolean`: Whether sidebar is expanded (true) or collapsed (false)
- `activeTab: string`: Currently selected tab (e.g., "dashboard", "portfolio")
- `onTabChange: (tab: string) => void`: Callback function to notify parent of tab change
- `onToggle: () => void`: Callback function to toggle sidebar open/closed

---

## Section 3: Component Function Start (Line 52)

```tsx
function SidebarComponent({ isOpen, activeTab, onTabChange, onToggle }: SidebarProps) {
```

**Explanation:**
- Function component definition
- Destructures props from `SidebarProps` interface
- This is the main component function (wrapped with `memo` at the end)

---

## Section 4: Hooks & State (Lines 53-68)

```tsx
const { settings: pageVisibility } = usePageVisibility();
```

**Explanation:**
- Gets page visibility settings from context
- Renames `settings` to `pageVisibility` for clarity
- Currently unused in this component (prepared for future feature)
- If you later want to hide certain menu items, you'd check `pageVisibility.dashboard`, etc.

```tsx
const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
```

**Explanation:**
- Creates local state to track which menu items are expanded (showing sub-items)
- `useState<Set<string>>`: TypeScript type - a Set of strings
- `new Set()`: Initial value - empty Set (no items expanded initially)
- Example: If user expands "Backtesting", `expandedItems` becomes `Set(['backtest'])`
- Uses `Set` instead of array for O(1) lookup performance

```tsx
const { theme } = useTheme();
```

**Explanation:**
- Gets current theme from ThemeContext
- `theme` will be either `'light'` or `'dark'`
- Used throughout component to conditionally style elements

---

## Section 5: Event Handlers (Lines 58-175)

### Handler 1: toggleExpanded (Lines 58-68)

```tsx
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
```

**Explanation:**
- `useCallback`: Memoizes function to prevent recreation on every render
- `(value: string)`: Takes menu item value (e.g., "backtest")
- `setExpandedItems(prev => {...})`: Functional update pattern
  - `prev`: Previous state (current Set of expanded items)
  - `new Set(prev)`: Creates a copy (Sets are mutable, so we copy)
- `if (newExpanded.has(value))`: Checks if item is already expanded
  - If yes: `delete(value)` - collapses it
  - If no: `add(value)` - expands it
- `return newExpanded`: Returns new Set to update state
- `[]`: Empty dependency array - function never changes

**Example:**
- Initial: `expandedItems = Set([])`
- User clicks "Backtesting": `toggleExpanded('backtest')` → `expandedItems = Set(['backtest'])`
- User clicks again: `toggleExpanded('backtest')` → `expandedItems = Set([])`

---

### Handler 2: allMenuItems (Lines 71-142)

```tsx
const allMenuItems: MenuItem[] = useMemo(() => [
```

**Explanation:**
- `useMemo`: Caches array so it's not recreated on every render
- `MenuItem[]`: TypeScript type - array of MenuItem objects
- Only recalculates when `activeTab` changes (see dependency array at end)

```tsx
{ 
  icon: TrendingUp, 
  label: "Dashboard", 
  active: activeTab === "dashboard", 
  value: "dashboard",
  visible: true, // Always visible
},
```

**Explanation:**
- First menu item definition
- `icon: TrendingUp`: Uses TrendingUp icon from lucide-react
- `label: "Dashboard"`: Text shown in sidebar
- `active: activeTab === "dashboard"`: True if user is on dashboard page
- `value: "dashboard"`: Identifier used for navigation
- `visible: true`: Always shown (not filtered out)

```tsx
{ 
  icon: Layers, 
  label: "Strategies", 
  active: activeTab === "strategy", 
  value: "strategy",
  visible: true,
},
```

**Explanation:**
- Similar structure for Strategies menu item
- `active` checks if `activeTab === "strategy"`

```tsx
{ 
  icon: Activity, 
  label: "Backtesting", 
  active: activeTab === "backtest" || activeTab === "backtest-portfolio" || 
         activeTab === "backtest-main" || activeTab === "backtest-tradingview" || 
         activeTab === "backtest-tv", 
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
```

**Explanation:**
- Menu item with sub-items (expandable)
- `active`: True if ANY backtesting-related tab is active (parent or child)
- `subItems`: Array of SubMenuItem objects
  - Each sub-item has its own icon, label, value
  - When parent is expanded, these render below it

```tsx
], [activeTab]);
```

**Explanation:**
- Closes the `useMemo` array
- `[activeTab]`: Dependency array - recalculates when `activeTab` changes
- This ensures `active` property updates when user navigates

---

### Handler 3: menuItems (Line 145)

```tsx
const menuItems = useMemo(() => allMenuItems.filter(item => item.visible), [allMenuItems]);
```

**Explanation:**
- Filters menu items to only show visible ones
- `allMenuItems.filter(item => item.visible)`: Keeps items where `visible === true`
- `useMemo`: Caches filtered result
- `[allMenuItems]`: Recalculates when menu items change
- Currently all items are visible, but this prepares for future filtering

---

### Handler 4: handleMenuClick (Lines 147-171)

```tsx
const handleMenuClick = useCallback((item: MenuItem) => {
```

**Explanation:**
- Main click handler for menu items
- `useCallback`: Memoized to prevent recreation
- `(item: MenuItem)`: Receives the clicked menu item object

```tsx
if (item.subItems && item.subItems.length > 0) {
```

**Explanation:**
- Checks if clicked item has sub-items (expandable menu)

```tsx
// If item has sub-items, toggle expansion
if (item.value) {
  toggleExpanded(item.value);
}
```

**Explanation:**
- If item has a value, toggle its expanded state
- This shows/hides the sub-menu

```tsx
// Also navigate to the parent if it has a value
if (item.value && !expandedItems.has(item.value)) {
  onTabChange(item.value);
```

**Explanation:**
- If item wasn't expanded before, navigate to parent tab
- `!expandedItems.has(item.value)`: Checks if item was NOT expanded
- `onTabChange(item.value)`: Calls parent's handler to change active tab

```tsx
// Auto-close sidebar on mobile after navigation
if (window.innerWidth < 1024) {
  onToggle();
}
```

**Explanation:**
- Mobile optimization: closes sidebar after clicking (on screens < 1024px)
- `window.innerWidth < 1024`: Checks if mobile/tablet
- `onToggle()`: Closes sidebar

```tsx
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
```

**Explanation:**
- Else branch: item has no sub-items (regular menu item)
- Just navigates to the tab
- Also auto-closes on mobile

```tsx
}, [expandedItems, onTabChange, onToggle]);
```

**Explanation:**
- Dependency array for `useCallback`
- Function recreates if `expandedItems`, `onTabChange`, or `onToggle` change

---

### Handler 5: isSubItemActive (Lines 173-175)

```tsx
const isSubItemActive = useCallback((subItemValue: string) => {
  return activeTab === subItemValue;
}, [activeTab]);
```

**Explanation:**
- Helper function to check if a sub-item is currently active
- `(subItemValue: string)`: Takes sub-item's value (e.g., "backtest-main")
- `return activeTab === subItemValue`: Returns true if matches current tab
- `[activeTab]`: Recalculates when activeTab changes
- Used in JSX to highlight active sub-items

---

## Section 6: Style Memoization (Lines 178-213)

### sidebarStyle (Lines 178-188)

```tsx
const sidebarStyle = useMemo(() => ({
  background: theme === 'dark' 
    ? '#1c222c' 
    : 'linear-gradient(180deg, var(--us-bg-main) 0%, var(--us-bg-card) 100%)',
  borderRight: theme === 'dark' ? '1px solid var(--us-border-subtle)' : '1px solid var(--us-border)',
  borderTopRightRadius: '24px',
  borderBottomRightRadius: '24px',
  boxShadow: isOpen 
    ? (theme === 'dark' ? 'none' : '4px 0 24px rgba(0, 0, 0, 0.12), 0 0 48px rgba(0, 0, 0, 0.03)')
    : (theme === 'dark' ? 'none' : '2px 0 12px rgba(0, 0, 0, 0.08)')
}), [theme, isOpen]);
```

**Explanation:**
- `useMemo`: Caches style object to avoid recreation
- `background`: Dark = solid color, Light = gradient
- `borderRight`: Different border color based on theme
- `borderTopRightRadius` / `borderBottomRightRadius`: Rounded corners on right side
- `boxShadow`: 
  - Dark mode: no shadow
  - Light mode: shadow when open, lighter shadow when closed
- `[theme, isOpen]`: Recalculates when theme or sidebar state changes

### activeItemStyleDark (Lines 191-195)

```tsx
const activeItemStyleDark = useMemo(() => ({
  backgroundColor: '#2a3038',
  borderLeft: 'none',
  boxShadow: 'none'
}), []);
```

**Explanation:**
- Style for active menu item in dark theme
- `backgroundColor`: Slightly lighter than sidebar background
- `borderLeft: 'none'`: No left border in dark mode
- `boxShadow: 'none'`: No shadow
- `[]`: Never changes (static style)

### activeItemStyleLight (Lines 197-201)

```tsx
const activeItemStyleLight = useMemo(() => ({
  backgroundColor: 'rgba(0, 0, 0, 0.08)',
  borderLeft: '3px solid rgba(0, 0, 0, 0.3)',
  boxShadow: '0 0 12px rgba(0, 0, 0, 0.12)'
}), []);
```

**Explanation:**
- Style for active menu item in light theme
- `backgroundColor`: Semi-transparent black overlay
- `borderLeft`: 3px solid border on left (visual indicator)
- `boxShadow`: Subtle shadow for depth
- `[]`: Never changes

### activeSubItemStyleDark & activeSubItemStyleLight (Lines 203-213)

**Explanation:**
- Similar to active item styles, but for sub-items
- Slightly different colors/shadows to distinguish hierarchy
- Same memoization pattern

---

## Section 7: JSX Rendering (Lines 215-427)

### Fragment & Mobile Overlay (Lines 216-223)

```tsx
<>
  {/* Mobile Overlay */}
  {isOpen && (
    <div 
      className="fixed inset-0 bg-black/50 z-30 lg:hidden"
      onClick={onToggle}
    />
  )}
```

**Explanation:**
- `<>...</>`: React Fragment (groups elements without extra DOM node)
- `{isOpen && ...}`: Conditional rendering - only shows if sidebar is open
- `fixed inset-0`: Full-screen overlay (positioned fixed, covers entire viewport)
- `bg-black/50`: Semi-transparent black background (50% opacity)
- `z-30`: Z-index 30 (above most content, below sidebar)
- `lg:hidden`: Hidden on large screens (desktop doesn't need overlay)
- `onClick={onToggle}`: Clicking overlay closes sidebar

---

### Sidebar Container (Lines 225-229)

```tsx
<aside 
  className={`fixed left-0 top-[64px] sm:top-[80px] h-[calc(100vh-64px)] sm:h-[calc(100vh-80px)] transition-all duration-300 ${ 
    isOpen ? 'w-64 z-40' : 'w-0 lg:w-20 -translate-x-full lg:translate-x-0 z-40'
  }`}
  style={sidebarStyle}
>
```

**Explanation:**
- `<aside>`: Semantic HTML element for sidebar
- `fixed left-0`: Fixed position on left side of screen
- `top-[64px] sm:top-[80px]`: Starts below header (64px on mobile, 80px on larger screens)
- `h-[calc(100vh-64px)]`: Height = viewport height minus header height
- `transition-all duration-300`: Smooth CSS transitions (300ms)
- Conditional classes:
  - If `isOpen`: `w-64` (256px wide), `z-40` (above overlay)
  - If closed: `w-0` (0px on mobile), `lg:w-20` (80px on desktop), `-translate-x-full` (hidden left on mobile), `lg:translate-x-0` (visible on desktop)
- `style={sidebarStyle}`: Applies memoized inline styles

---

### Inner Container (Line 231)

```tsx
<div className="flex flex-col h-full relative">
```

**Explanation:**
- `flex flex-col`: Flexbox column layout (vertical stacking)
- `h-full`: Full height of parent
- `relative`: Positioning context for absolute children

---

### Gradient Overlay (Lines 233-241)

```tsx
{theme === 'light' && (
  <div 
    className="absolute inset-0 opacity-30 pointer-events-none"
    style={{
      background: 'radial-gradient(circle at top, rgba(0, 0, 0, 0.04) 0%, transparent 70%)'
    }}
  />
)}
```

**Explanation:**
- Only shows in light theme
- `absolute inset-0`: Covers entire sidebar
- `opacity-30`: 30% opacity
- `pointer-events-none`: Doesn't block clicks
- `radial-gradient`: Subtle gradient from top center

---

### Scrollable Content (Line 244)

```tsx
<div className="flex-1 overflow-y-auto py-6 custom-scrollbar relative z-10">
```

**Explanation:**
- `flex-1`: Takes remaining vertical space
- `overflow-y-auto`: Enables vertical scrolling if content overflows
- `py-6`: Padding top and bottom (24px)
- `custom-scrollbar`: Custom scrollbar styling (defined in CSS)
- `relative z-10`: Above gradient overlay

---

### Menu Items Container (Lines 246-375)

```tsx
<div className={isOpen ? "px-3" : "px-0"}>
  {!isOpen && <div className="h-2" />}
  <div className="space-y-1">
```

**Explanation:**
- Conditional padding: `px-3` when open, `px-0` when closed
- Spacer div when closed (for alignment)
- `space-y-1`: Vertical spacing between menu items (4px)

```tsx
{menuItems.map((item) => (
  <div key={item.label}>
```

**Explanation:**
- Maps over filtered menu items
- `key={item.label}`: React key for list rendering (unique identifier)

---

### Main Menu Item Button (Lines 257-314)

```tsx
<SimpleTooltip
  content={item.label}
  side="right"
  disabled={isOpen}
>
```

**Explanation:**
- Tooltip shows label when sidebar is collapsed
- `side="right"`: Tooltip appears to the right
- `disabled={isOpen}`: No tooltip when sidebar is expanded (label is visible)

```tsx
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
```

**Explanation:**
- `variant="ghost"`: Ghost button style (transparent background)
- `onClick={() => handleMenuClick(item)}`: Calls handler with item
- Conditional classes:
  - `w-full`: Full width
  - `justify-start gap-3 px-3`: When open - left align with gap and padding
  - `justify-center px-0`: When closed - center align, no padding
  - `h-12`: Height 48px
  - `transition-all duration-200`: Smooth transitions
  - `group`: Enables group hover effects
  - `relative overflow-hidden`: Positioning context, clips overflow
  - Text colors based on `active` and `theme`
- `style={...}`: Applies active styles if item is active

```tsx
{/* Active indicator glow - only in light mode */}
{item.active && theme === 'light' && (
  <div 
    className="absolute inset-0 opacity-40"
    style={{
      background: 'linear-gradient(90deg, rgba(0, 0, 0, 0.05) 0%, transparent 100%)'
    }}
  />
)}
```

**Explanation:**
- Visual indicator for active item in light mode
- `absolute inset-0`: Covers entire button
- `opacity-40`: 40% opacity
- Gradient from left to right

```tsx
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
      : { backgroundColor: 'rgba(0, 0, 0, 0.08)' }
  }
/>
```

**Explanation:**
- Hover overlay effect
- `opacity-0`: Hidden by default
- `group-hover:opacity-100`: Shows on hover (parent has `group` class)
- Background color based on theme

```tsx
<item.icon 
  className={`h-5 w-5 shrink-0 relative z-10 transition-all duration-200 ${
    item.active 
      ? ''
      : 'group-hover:scale-110'
  }`} 
/>
```

**Explanation:**
- Renders icon component dynamically
- `h-5 w-5`: 20px × 20px
- `shrink-0`: Prevents icon from shrinking in flexbox
- `relative z-10`: Above hover overlay
- `group-hover:scale-110`: Scales up 10% on hover (if not active)

```tsx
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
```

**Explanation:**
- Only shows when sidebar is open
- `item.label`: Menu item text
- `flex-1`: Takes remaining space
- `font-['Inter']`: Uses Inter font
- Conditional chevron:
  - `ChevronUp` if expanded
  - `ChevronDown` if collapsed
  - `expandedItems.has(item.value || '')`: Checks if item is in expanded Set

---

### Sub-Menu Items (Lines 318-371)

```tsx
{isOpen && item.subItems && expandedItems.has(item.value || '') && (
```

**Explanation:**
- Only renders if:
  - Sidebar is open
  - Item has sub-items
  - Item is expanded

```tsx
<div className="ml-4 mt-1 space-y-1 pl-2 relative">
  {/* Animated border - only in light mode */}
  {theme === 'light' && (
    <div 
      className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
      style={{
        background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.04) 100%)',
        boxShadow: '0 0 4px rgba(0, 0, 0, 0.06)'
      }}
    />
  )}
```

**Explanation:**
- Sub-menu container with left margin (indentation)
- Vertical border line in light mode (visual hierarchy)

```tsx
{item.subItems.filter(subItem => subItem.visible !== false).map((subItem) => (
```

**Explanation:**
- Filters sub-items to only show visible ones
- Maps over filtered sub-items

```tsx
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
```

**Explanation:**
- Similar to main menu button, but:
  - `h-10`: Smaller height (40px vs 48px)
  - `text-sm`: Smaller text
  - `gap-2`: Smaller gap
  - Calls `onTabChange(subItem.value)` directly (navigates to sub-item)
  - Uses `isSubItemActive()` to check if active
  - Applies sub-item active styles

---

### Toggle Button (Lines 379-424)

```tsx
<div 
  className="border-t p-3 relative z-10"
  style={{
    borderColor: theme === 'dark' ? 'var(--us-border-subtle)' : 'var(--us-border)',
    background: theme === 'light' ? 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.02) 100%)' : 'transparent'
  }}
>
```

**Explanation:**
- Bottom section with border-top
- Conditional border color and background based on theme

```tsx
<Button
  variant="ghost"
  onClick={onToggle}
  className={`w-full ${isOpen ? 'justify-start gap-3 px-3' : 'justify-center px-0'} h-12 group relative overflow-hidden transition-all duration-200`}
  style={{
    color: theme === 'dark' ? 'var(--us-text-secondary)' : '#4B5563'
  }}
>
```

**Explanation:**
- Toggle button to collapse/expand sidebar
- Same layout logic as menu items
- Calls `onToggle()` when clicked

```tsx
{isOpen ? (
  <ChevronLeft className={`h-5 w-5 shrink-0 relative z-10 transition-all duration-200 ${theme === 'light' ? 'group-hover:scale-110 group-hover:text-gray-900' : ''}`} />
) : (
  <ChevronRight className={`h-5 w-5 shrink-0 relative z-10 transition-all duration-200 ${theme === 'light' ? 'group-hover:scale-110 group-hover:text-gray-900' : ''}`} />
)}

{isOpen && <span className={`relative z-10 font-['Inter'] text-sm transition-colors ${theme === 'light' ? 'group-hover:text-gray-900' : ''}`}>Collapse</span>}
```

**Explanation:**
- Shows `ChevronLeft` when open (pointing left = collapse)
- Shows `ChevronRight` when closed (pointing right = expand)
- Shows "Collapse" text when open

---

## Section 8: Export (Line 431)

```tsx
export const Sidebar = memo(SidebarComponent);
```

**Explanation:**
- Exports component wrapped with `memo`
- `memo`: React optimization that prevents re-render if props haven't changed
- Only re-renders when `isOpen`, `activeTab`, `onTabChange`, or `onToggle` change
- Improves performance by avoiding unnecessary renders

---

## Summary: Key Concepts

1. **State Management**:
   - Local state: `expandedItems` (which menus are open)
   - Props: `isOpen`, `activeTab` (from parent)
   - Context: `theme`, `pageVisibility` (global)

2. **Performance Optimizations**:
   - `memo`: Prevents re-renders
   - `useMemo`: Caches computed values (styles, menu items)
   - `useCallback`: Caches functions (handlers)

3. **Conditional Rendering**:
   - `{isOpen && ...}`: Show/hide based on state
   - `{theme === 'dark' ? ... : ...}`: Theme-based styling
   - `{item.active ? ... : ...}`: Active state styling

4. **Event Handling**:
   - Click handlers call parent callbacks (`onTabChange`, `onToggle`)
   - Mobile optimization: auto-closes sidebar after navigation

5. **Accessibility**:
   - Semantic HTML (`<aside>`)
   - Tooltips for collapsed state
   - Keyboard navigation (via Button components)

This component is well-optimized and follows React best practices!

