import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, CreditCard, Receipt, Users, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-br from-brand-700 to-brand-500 pt-12 pb-24 px-6 rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-white text-2xl font-bold tracking-tight">Codipay</h1>
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-white font-bold">JD</span>
            </div>
          </div>
          
          <div className="text-white/90 mb-2 text-sm font-medium">Monthly Spending</div>
          <div className="text-white text-4xl font-bold mb-4">$ 45.230<span className="text-2xl text-white/70">,00</span></div>
          
          <div className="flex gap-3 mt-4">
             <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-white text-xs flex items-center">
                <span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>
                +12% vs last month
             </div>
          </div>
        </div>
      </div>

      {/* Main Actions - Floating Cards */}
      <div className="px-6 -mt-12 relative z-20 grid grid-cols-2 gap-4">
        <button 
          onClick={() => navigate('/scan-intro')}
          className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex flex-col items-center justify-center gap-3 h-32"
        >
          <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
            <Plus size={24} strokeWidth={3} />
          </div>
          <span className="font-semibold text-gray-800">New Bill</span>
        </button>

        <button 
          onClick={() => navigate('/history')}
          className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex flex-col items-center justify-center gap-3 h-32"
        >
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
            <Receipt size={24} strokeWidth={2.5} />
          </div>
          <span className="font-semibold text-gray-800">History</span>
        </button>
      </div>

      {/* Recent Activity */}
      <div className="px-6 mt-8 pb-20">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Recent Splits</h3>
          <button onClick={() => navigate('/history')} className="text-brand-600 text-sm font-medium">View All</button>
        </div>

        <div className="space-y-4">
          {[
            { id: 1, name: "Don Julio Parrilla", date: "Yesterday", amount: 12500, users: 4, img: "https://picsum.photos/50/50?random=1" },
            { id: 2, name: "Guerrin Pizza", date: "Oct 24", amount: 4300, users: 3, img: "https://picsum.photos/50/50?random=2" },
            { id: 3, name: "Rappi Delivery", date: "Oct 20", amount: 8900, users: 2, img: "https://picsum.photos/50/50?random=3" },
          ].map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src={item.img} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <h4 className="font-semibold text-gray-800">{item.name}</h4>
                  <div className="flex items-center text-xs text-gray-500 gap-2">
                    <span>{item.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Users size={10} /> {item.users}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">- ${item.amount.toLocaleString()}</div>
                <div className="text-xs text-brand-600 font-medium">Paid</div>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Banner */}
        <div className="mt-8 bg-gray-900 rounded-2xl p-5 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-bold text-lg mb-1">Invite friends</h4>
            <p className="text-white/70 text-sm mb-3">Get Premium features for free when you invite 3 friends.</p>
            <button className="bg-white text-gray-900 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2">
              Share Link <ArrowRight size={12} />
            </button>
          </div>
          <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-4 translate-y-4">
             <Users size={120} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;