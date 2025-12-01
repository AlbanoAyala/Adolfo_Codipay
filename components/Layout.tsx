import React from 'react';
import { Home, ScanLine, PieChart, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  // Hide nav on specific flows like full-screen scanning
  const hideNav = location.pathname === '/scan';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative">
      <main className="flex-1 overflow-y-auto no-scrollbar relative">
        {children}
      </main>
      
      {!hideNav && (
        <nav className="bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50">
          <button 
            onClick={() => navigate('/')}
            className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-brand-600' : 'text-gray-400'}`}
          >
            <Home size={24} />
            <span className="text-xs font-medium">Home</span>
          </button>
          
          <button 
             onClick={() => navigate('/scan-intro')}
             className="flex flex-col items-center gap-1 -mt-8"
          >
            <div className="bg-brand-600 p-4 rounded-full shadow-lg hover:bg-brand-700 transition-colors text-white border-4 border-gray-50">
              <ScanLine size={28} />
            </div>
            <span className="text-xs font-medium text-gray-500">Scan</span>
          </button>

          <button 
             onClick={() => navigate('/history')}
             className={`flex flex-col items-center gap-1 ${isActive('/history') ? 'text-brand-600' : 'text-gray-400'}`}
          >
            <PieChart size={24} />
            <span className="text-xs font-medium">Activity</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default Layout;