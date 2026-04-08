import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Screens
import SplashOnboarding from './screens/SplashOnboarding';
import HomeWorld from './screens/HomeWorld';
import GameModeEntry from './screens/GameModeEntry';
import GameBrowse from './screens/GameBrowse';
import StoryModeEntry from './screens/StoryModeEntry';
import ShowsDiscovery from './screens/ShowsDiscovery';
import NewsModeEntry from './screens/NewsModeEntry';
import NewsNuggets from './screens/NewsNuggets';
import RewardsScreen from './screens/RewardsScreen';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, errorInfo) { console.error("Router error:", error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', background: '#1e1b4b', color: 'white', height: '100vh' }}>
          <h2>Whoops, something crashed!</h2>
          <pre style={{ background: '#000', padding: '1rem', marginTop: '1rem' }}>
            {this.state.error?.toString()}
          </pre>
          <button onClick={() => window.location.reload()} style={{ marginTop: '1rem', padding: '8px 16px' }}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<SplashOnboarding />} />
        <Route path="/home" element={<HomeWorld />} />
        
        {/* Game Mode */}
        <Route path="/game-entry" element={<GameModeEntry />} />
        <Route path="/games" element={<GameBrowse />} />
        
        {/* Story Mode */}
        <Route path="/story-entry" element={<StoryModeEntry />} />
        <Route path="/shows" element={<ShowsDiscovery />} />
        
        {/* News Mode */}
        <Route path="/news-entry" element={<NewsModeEntry />} />
        <Route path="/news" element={<NewsNuggets />} />
        
        {/* Rewards */}
        <Route path="/rewards" element={<RewardsScreen />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <div className="orientation-warning">
        <h1>📱 Rotate Device</h1>
        <p>Peblo is experienced in landscape mode.</p>
      </div>
      <Router>
        <div className="app-container">
          <AnimatedRoutes />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
