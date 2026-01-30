# Data Flow Diagram: Props vs Context

## Overview
This document explains how data flows through your React application, distinguishing between **Props** (parent-to-child data passing) and **Context** (global state accessible anywhere).

---

## Visual Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         main.tsx (Entry Point)                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  ReactDOM.createRoot()                                        │  │
│  │  └─> Renders <ThemeProvider>                                  │  │
│  │      └─> Renders <App />                                       │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    ThemeContext (Global State)                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  State: theme ('light' | 'dark')                              │  │
│  │  Function: toggleTheme()                                      │  │
│  │                                                                │  │
│  │  ✅ Available to ALL components via useTheme() hook           │  │
│  │  ✅ Persists in localStorage                                  │  │
│  │  ✅ Updates <html> class automatically                        │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         App.tsx (Main Component)                    │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  LOCAL STATE (useState):                                      │  │
│  │    • sidebarOpen: boolean                                     │  │
│  │    • activeTab: string                                        │  │
│  │                                                                │  │
│  │  HANDLERS (useCallback):                                      │  │
│  │    • handleMenuClick() → toggles sidebarOpen                  │  │
│  │    • handleTabChange(tab) → sets activeTab                    │  │
│  │                                                                │  │
│  │  WRAPS CHILDREN:                                              │  │
│  │    <PageVisibilityProvider>                                   │  │
│  │      <Header />                                               │  │
│  │      <Sidebar />                                              │  │
│  │      <main>                                                   │  │
│  │        {activeTab === 'dashboard' && <Dashboard />}          │  │
│  │      </main>                                                  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
         │                    │                    │
         │                    │                    │
         │ PROPS             │ PROPS              │ PROPS
         │                    │                    │
         ▼                    ▼                    ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│    Header.tsx   │  │   Sidebar.tsx   │  │  Dashboard.tsx  │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ PROPS RECEIVED: │  │ PROPS RECEIVED: │  │ PROPS RECEIVED: │
│ • onMenuClick   │  │ • isOpen        │  │ • (none)        │
│ • onTabChange   │  │ • activeTab     │  │                 │
│                 │  │ • onTabChange   │  │ CONTEXT USED:   │
│ CONTEXT USED:   │  │ • onToggle      │  │ • useTheme()    │
│ • useTheme()    │  │                 │  │                 │
│                 │  │ CONTEXT USED:   │  │                 │
│ LOCAL STATE:    │  │ • useTheme()    │  │                 │
│ • isSearchExpanded│ • usePageVisibility()│                 │
│                 │  │                 │  │ LOCAL STATE:    │
│                 │  │ LOCAL STATE:    │  │ • (none)        │
│                 │  │ • expandedItems │  │                 │
└─────────────────┘  └─────────────────┘  └─────────────────┘
         │                    │                    │
         │                    │                    │
         │                    │                    │
         └────────────────────┴────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│              PageVisibilityContext (Global State)                   │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  State: settings { [key: string]: boolean }                   │  │
│  │  Function: updateSettings(newSettings)                        │  │
│  │                                                                │  │
│  │  ✅ Available to ALL components via usePageVisibility() hook  │  │
│  │  ✅ Used to show/hide menu items (future feature)             │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Types Explained

### 1. **Props (Parent → Child)**
Props are data passed **downward** from parent to child components.

#### Example: App → Header
```tsx
// App.tsx (Parent)
<Header 
  onMenuClick={handleMenuClick}  // ← Function passed as prop
  onTabChange={handleTabChange}  // ← Function passed as prop
/>

// Header.tsx (Child)
function HeaderComponent({ onMenuClick, onTabChange }: HeaderProps) {
  // Can call onMenuClick() to notify parent
  // Can call onTabChange('settings') to change tab
}
```

**Flow Direction**: ⬇️ **DOWNWARD ONLY** (Parent → Child)
- Parent controls what data child receives
- Child can trigger parent functions via callbacks
- **Cannot pass data upward directly** (use callbacks instead)

---

### 2. **Context (Global State)**
Context provides data that **any component** can access without prop drilling.

#### Example: ThemeContext
```tsx
// ThemeContext.tsx (Provider)
<ThemeContext.Provider value={{ theme, toggleTheme }}>
  {children}  // ← All children can access theme
</ThemeContext.Provider>

// Header.tsx (Anywhere in the tree)
const { theme, toggleTheme } = useTheme();  // ← Direct access!

// Dashboard.tsx (Anywhere in the tree)
const { theme } = useTheme();  // ← Same context, same data!
```

**Flow Direction**: 🌐 **GLOBAL** (Available everywhere)
- No need to pass props through intermediate components
- Any component can read/write (if provider allows)
- Perfect for theme, user auth, global settings

---

## Detailed Component Interactions

### Scenario 1: User Clicks Sidebar Menu Item

```
User clicks "Portfolio" in Sidebar
         │
         ▼
Sidebar.tsx: handleMenuClick() called
         │
         ▼
onTabChange('portfolio') called  ← This is a prop function
         │
         ▼
App.tsx: handleTabChange('portfolio') executes
         │
         ▼
setActiveTab('portfolio')  ← Updates App's local state
         │
         ▼
App re-renders with new activeTab
         │
         ▼
<main> shows: {activeTab === 'portfolio' && <div>Portfolio...</div>}
         │
         ▼
Sidebar re-renders (receives new activeTab prop)
         │
         ▼
"Portfolio" menu item now has active={true} → highlighted
```

**Key Points**:
- ✅ **Props flow DOWN**: App passes `activeTab` to Sidebar
- ✅ **Callbacks flow UP**: Sidebar calls `onTabChange()` to notify App
- ✅ **State lives in App**: App owns `activeTab`, Sidebar just displays it

---

### Scenario 2: User Toggles Theme

```
User clicks theme toggle button in Header
         │
         ▼
Header.tsx: toggleTheme() called  ← From useTheme() context
         │
         ▼
ThemeContext: setTheme() updates state
         │
         ▼
ThemeContext: useEffect runs
         │
         ├─> Updates <html> class to 'dark' or 'light'
         └─> Saves to localStorage
         │
         ▼
ThemeContext re-renders all consumers
         │
         ├─> Header re-renders (uses theme for colors)
         ├─> Sidebar re-renders (uses theme for colors)
         └─> Dashboard re-renders (uses theme for colors)
```

**Key Points**:
- ✅ **Context is global**: All components get theme update automatically
- ✅ **No prop drilling**: Header doesn't need to pass theme to Sidebar
- ✅ **Single source of truth**: ThemeContext owns the theme state

---

### Scenario 3: User Opens/Closes Sidebar (Mobile)

```
User clicks hamburger menu in Header
         │
         ▼
Header.tsx: onMenuClick() called  ← Prop from App
         │
         ▼
App.tsx: handleMenuClick() executes
         │
         ▼
setSidebarOpen(prev => !prev)  ← Toggles state
         │
         ▼
App re-renders with new sidebarOpen value
         │
         ├─> Passes isOpen={true} to Sidebar (prop)
         └─> Updates <main> className (prop-based styling)
         │
         ▼
Sidebar.tsx receives isOpen={true}
         │
         ▼
Sidebar applies CSS classes: w-64 (expanded width)
         │
         ▼
Sidebar slides in from left (CSS transition)
```

**Key Points**:
- ✅ **State in App**: App controls sidebar visibility
- ✅ **Props control UI**: Sidebar receives `isOpen` to show/hide
- ✅ **Callback for interaction**: Header calls `onMenuClick` to request toggle

---

## Comparison: Props vs Context

| Feature | Props | Context |
|---------|-------|---------|
| **Direction** | ⬇️ Parent → Child only | 🌐 Global (anywhere) |
| **Setup** | Pass as attributes | Wrap with Provider |
| **Use Case** | Component-specific data | App-wide shared state |
| **Performance** | Fast (direct passing) | Slightly slower (context lookup) |
| **When to Use** | Parent-child communication | Theme, auth, global settings |
| **Example** | `activeTab`, `isOpen` | `theme`, `user`, `settings` |

---

## Best Practices in Your Project

### ✅ **Props Used For:**
1. **Component-specific state** (e.g., `activeTab`, `sidebarOpen`)
2. **Event handlers** (e.g., `onMenuClick`, `onTabChange`)
3. **Configuration** (e.g., `isOpen`, `activeTab`)

### ✅ **Context Used For:**
1. **Theme** (`ThemeContext`) - needed everywhere
2. **Page visibility settings** (`PageVisibilityContext`) - future feature
3. **User authentication** (if you add it later)

### ✅ **Local State Used For:**
1. **UI-only state** (e.g., `isSearchExpanded` in Header)
2. **Component-internal logic** (e.g., `expandedItems` in Sidebar)

---

## Summary

**Your app uses a hybrid approach:**
- **Props** for parent-child communication (App ↔ Header, App ↔ Sidebar)
- **Context** for global state (Theme, PageVisibility)
- **Local State** for component-specific UI state

This is a **best practice** pattern! It keeps your code:
- ✅ **Maintainable**: Clear data ownership
- ✅ **Performant**: Only re-renders what needs to update
- ✅ **Scalable**: Easy to add new features

