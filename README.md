# Figma UI Frontend

A modern, efficient frontend application built with React + TypeScript + Vite, matching the Figma design specifications.

## 🚀 Features

- ⚡ **Lightning Fast** - Powered by Vite for instant HMR
- 🎨 **Modern UI** - Beautiful, responsive design matching Figma specifications
- 🌓 **Dark/Light Mode** - Seamless theme switching
- 📱 **Responsive** - Works perfectly on all devices
- 🔒 **Type Safe** - Full TypeScript support
- 🎯 **Ready for API** - Structured for easy API integration

## 🛠️ Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible Components
- **Lucide React** - Icons
- **Nexus Backend** - API Backend (Ready for integration)

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 🏗️ Build

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/       # React components
│   ├── ui/          # Reusable UI components
│   ├── Header.tsx   # Top navigation bar
│   ├── Sidebar.tsx  # Side navigation menu
│   └── Dashboard.tsx # Main dashboard
├── contexts/        # React contexts
├── lib/            # Utility functions
└── App.tsx         # Main app component
```

## 🔌 API Integration

The project is structured and ready for **Nexus Backend** API integration. Update the API configuration in:
- `src/api/config.ts` - Set your Nexus backend API URL

## 🎨 Theme System

The app supports both dark and light themes with smooth transitions. Theme preference is saved in localStorage.

## 📝 License

MIT

