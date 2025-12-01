import React, { createContext, useState, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ScanIntro from './pages/ScanIntro';
import Split from './pages/Split';
import Pay from './pages/Pay';
import History from './pages/History';
import { BillSession, Participant } from './types';

// Context definition
interface AppContextType {
  currentSession: BillSession | null;
  setSession: (session: BillSession | null) => void;
  updateSession: (updater: (prev: BillSession) => BillSession) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSession, setSession] = useState<BillSession | null>(null);

  const updateSession = (updater: (prev: BillSession) => BillSession) => {
    setSession((prev) => {
      if (!prev) return null;
      return updater(prev);
    });
  };

  return (
    <AppContext.Provider value={{ currentSession, setSession, updateSession }}>
      {children}
    </AppContext.Provider>
  );
};

const AppContent: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scan-intro" element={<ScanIntro />} />
        <Route path="/split" element={<Split />} />
        <Route path="/pay" element={<Pay />} />
        <Route path="/history" element={<History />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AppProvider>
  );
};

export default App;