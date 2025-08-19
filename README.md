# Solar Flow Architect PWA

A comprehensive Progressive Web App for solar system design, analysis, and optimization with PVGIS integration, load calculations, and component management.

## 🌟 Features

### Core Functionality
- **Solar System Design**: Interactive workspace for designing solar installations
- **Load Calculator**: Calculate energy requirements and system sizing
- **PVGIS Integration**: Real-world solar resource data and performance analysis
- **Component Management**: Comprehensive database of solar components with pricing
- **Cost Analysis**: Detailed financial analysis and ROI calculations
- **PDF Generation**: Professional reports and documentation

### PWA Capabilities
- **Offline Access**: Works without internet connection
- **Installable**: Can be installed on desktop, Android, and iOS devices
- **Fast Loading**: Optimized performance with service worker caching
- **Native Feel**: App-like experience across all platforms
- **Auto Updates**: Seamless updates when new versions are available

### Advanced Features
- **AI Chat Assistant**: Integrated AI help for solar system design
- **Climate Analysis**: Weather data integration for accurate predictions
- **Wind Resource Analysis**: Additional renewable energy analysis
- **Portfolio Management**: Manage multiple solar projects
- **Real-time Monitoring**: System performance tracking
- **OpenSolar Integration**: Direct access to OpenSolar platform

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/danleague16/solar-flow-architect-pwa.git
cd solar-flow-architect-pwa
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📱 PWA Installation

### Desktop (Chrome, Edge, Firefox)
1. Visit the application in your browser
2. Look for the install prompt or click the install icon in the address bar
3. Click "Install" to add the app to your desktop

### Android
1. Open the app in Chrome
2. Tap the menu (three dots) and select "Add to Home screen"
3. The app will be installed like a native Android app

### iOS (iPhone/iPad)
1. Open the app in Safari
2. Tap the Share button
3. Select "Add to Home Screen"
4. The app will appear on your home screen

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **PWA**: Vite PWA Plugin + Workbox
- **Backend**: Supabase
- **Maps**: Leaflet
- **Charts**: Recharts
- **PDF Generation**: jsPDF
- **State Management**: React Hooks

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── wizard/         # Project wizard components
│   ├── pvgis/          # PVGIS integration components
│   ├── analysis/       # Analysis and reporting components
│   └── ...             # Other feature components
├── pages/              # Page components
├── services/           # API services
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── hooks/              # Custom React hooks
└── integrations/       # Third-party integrations

public/
├── manifest.json       # PWA manifest
├── icon.svg           # App icon
├── pwa-*.png          # PWA icons
└── images/            # Static images

supabase/
├── functions/         # Edge functions
└── migrations/        # Database migrations
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_NREL_API_KEY=your_nrel_api_key
```

### PWA Configuration

The PWA is configured in `vite.config.ts` with:
- Service worker for offline functionality
- Manifest for app metadata
- Workbox for caching strategies
- Icon generation for all platforms

## 🌐 API Integrations

- **PVGIS**: European Commission's solar resource database
- **NREL**: National Renewable Energy Laboratory APIs
- **OpenSolar**: Solar design platform integration
- **Supabase**: Backend services and database

## 📊 Features Overview

### Solar System Design
- Drag-and-drop component placement
- Real-time system calculations
- Component compatibility checking
- Automated system optimization

### Analysis Tools
- Performance predictions
- Financial analysis and ROI
- Environmental impact assessment
- Comparative analysis tools

### Reporting
- Professional PDF reports
- Custom branding options
- Detailed technical specifications
- Financial projections

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, please open an issue on GitHub or contact the development team.

## 🔄 Updates

The PWA automatically checks for updates and prompts users when new versions are available. Updates are seamless and don't require manual intervention.

---

**Solar Flow Architect PWA** - Empowering solar energy professionals with cutting-edge design and analysis tools.
