import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Wallet, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useAppContext } from '../App';

const Pay: React.FC = () => {
  const navigate = useNavigate();
  const { currentSession, updateSession } = useAppContext();
  const [tipPercent, setTipPercent] = useState(10);
  const [showAllUsers, setShowAllUsers] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  if (!currentSession) return <div className="p-10">No session</div>;

  // Calculate totals
  const calculateUserTotal = (userId: string) => {
    let subtotal = 0;
    currentSession.items.forEach(item => {
      if (item.assignedTo.includes(userId)) {
        subtotal += item.price / item.assignedTo.length;
      }
    });
    return subtotal;
  };

  const currentUser = currentSession.participants.find(p => p.isCurrentUser) || currentSession.participants[0];
  const mySubtotal = calculateUserTotal(currentUser.id);
  const myTip = mySubtotal * (tipPercent / 100);
  const myTotal = mySubtotal + myTip;

  const handlePay = () => {
    setIsPaid(true);
    setTimeout(() => {
      // Simulate API call
      navigate('/');
    }, 2000);
  };

  if (isPaid) {
    return (
      <div className="h-full bg-brand-600 flex flex-col items-center justify-center text-white p-8">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle2 size={48} className="text-brand-600" />
        </div>
        <h2 className="text-3xl font-bold mb-2">Payment Sent!</h2>
        <p className="text-brand-200 text-center">Your share of ${myTotal.toLocaleString()} has been successfully transferred.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="px-6 py-4 bg-white sticky top-0 z-30 flex items-center gap-4 shadow-sm">
        <button onClick={() => navigate(-1)} className="text-gray-500">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Checkout</h1>
      </div>

      <div className="p-6 pb-32 overflow-y-auto">
        {/* Main Card */}
        <div className="bg-white rounded-2xl p-6 shadow-md mb-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-brand-500"></div>
          <div className="text-center mb-6">
            <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Your Share</p>
            <h2 className="text-4xl font-bold text-gray-900 my-2">${myTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h2>
            <div className="inline-block bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-xs font-bold">
              Including Tip
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal (Items)</span>
              <span className="font-medium">${mySubtotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Service / Tip ({tipPercent}%)</span>
              <span className="font-medium text-green-600">+ ${myTip.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
          </div>
        </div>

        {/* Tip Selector */}
        <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Add Tip</h3>
          <div className="flex justify-between gap-2">
            {[0, 10, 15, 20].map(pct => (
              <button
                key={pct}
                onClick={() => setTipPercent(pct)}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${
                  tipPercent === pct 
                    ? 'bg-brand-600 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {pct === 0 ? 'No' : `${pct}%`}
              </button>
            ))}
          </div>
        </div>

        {/* Other Participants Summary */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
          <button 
            onClick={() => setShowAllUsers(!showAllUsers)}
            className="w-full p-4 flex justify-between items-center text-sm font-bold text-gray-800 hover:bg-gray-50"
          >
            <span>Group Breakdown</span>
            {showAllUsers ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          {showAllUsers && (
            <div className="px-4 pb-4 space-y-3 bg-gray-50/50 pt-2 border-t border-gray-100">
              {currentSession.participants.map(p => {
                const sub = calculateUserTotal(p.id);
                const total = sub * (1 + tipPercent/100);
                return (
                  <div key={p.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                       <img src={p.avatar} className="w-6 h-6 rounded-full" alt="" />
                       <span className="text-gray-700">{p.name} {p.isCurrentUser && '(You)'}</span>
                    </div>
                    <span className="font-medium">${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Payment Methods */}
        <h3 className="text-sm font-bold text-gray-800 mb-3 px-1">Payment Method</h3>
        <div className="space-y-3">
          <button 
            onClick={handlePay}
            className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-500 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                <Wallet size={20} />
              </div>
              <div className="text-left">
                <div className="font-bold text-gray-900">Mercado Pago</div>
                <div className="text-xs text-gray-500">Balance: $45.230</div>
              </div>
            </div>
            <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-blue-500"></div>
          </button>

          <button 
            onClick={handlePay}
            className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-purple-500 transition-all"
          >
            <div className="flex items-center gap-3">
               {/* Mock MODO icon */}
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-700 font-bold text-xs">
                MODO
              </div>
              <div className="text-left">
                <div className="font-bold text-gray-900">Pay with MODO</div>
                <div className="text-xs text-gray-500">Linked to Santander</div>
              </div>
            </div>
             <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-purple-500"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pay;