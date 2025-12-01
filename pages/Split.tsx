import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, Check, Share2, MoreVertical } from 'lucide-react';
import { useAppContext } from '../App';
import { Participant } from '../types';

const Split: React.FC = () => {
  const navigate = useNavigate();
  const { currentSession, updateSession } = useAppContext();
  const [selectedItemIds, setSelectedItemIds] = useState<Set<string>>(new Set());
  const [currentUserIdx, setCurrentUserIdx] = useState(0);

  if (!currentSession) return <div className="p-10 text-center">No active session. <a href="/" className="text-brand-600 underline">Go Home</a></div>;

  const participants = currentSession.participants;
  const activeParticipant = participants[currentUserIdx];

  const handleAddParticipant = () => {
    const name = prompt("Enter friend's name:");
    if (name) {
      const newPerson: Participant = {
        id: `user-${Date.now()}`,
        name,
        avatar: `https://ui-avatars.com/api/?name=${name}&background=random&color=fff`,
        isCurrentUser: false
      };
      updateSession(prev => ({
        ...prev,
        participants: [...prev.participants, newPerson]
      }));
    }
  };

  const toggleItemAssignment = (itemId: string) => {
    updateSession(prev => {
      const newItems = prev.items.map(item => {
        if (item.id === itemId) {
          const isAssigned = item.assignedTo.includes(activeParticipant.id);
          let newAssignedTo;
          if (isAssigned) {
            newAssignedTo = item.assignedTo.filter(id => id !== activeParticipant.id);
          } else {
            newAssignedTo = [...item.assignedTo, activeParticipant.id];
          }
          return { ...item, assignedTo: newAssignedTo };
        }
        return item;
      });
      return { ...prev, items: newItems };
    });
  };

  const getAssignedInitials = (userIds: string[]) => {
    if (userIds.length === 0) return null;
    return (
      <div className="flex -space-x-2">
        {userIds.slice(0, 3).map(uid => {
          const user = participants.find(p => p.id === uid);
          if (!user) return null;
          return (
            <img 
              key={uid} 
              src={user.avatar} 
              className="w-6 h-6 rounded-full border-2 border-white" 
              alt={user.name} 
            />
          );
        })}
        {userIds.length > 3 && (
          <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-600">
            +{userIds.length - 3}
          </div>
        )}
      </div>
    );
  };

  const progress = (currentSession.items.filter(i => i.assignedTo.length > 0).length / currentSession.items.length) * 100;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-30">
        <button onClick={() => navigate('/')} className="text-gray-500">
          <ArrowLeft size={24} />
        </button>
        <div className="flex flex-col items-center">
          <span className="font-bold text-gray-900">Split Bill</span>
          <span className="text-xs text-gray-400">{currentSession.items.length} items</span>
        </div>
        <button className="text-gray-500">
          <MoreVertical size={24} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1 w-full bg-gray-100">
        <div className="h-full bg-brand-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
      </div>

      {/* Participants Selector */}
      <div className="py-4 px-6 overflow-x-auto no-scrollbar flex gap-4 border-b border-gray-100 bg-gray-50/50 sticky top-[65px] z-20 backdrop-blur-sm">
        {participants.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => setCurrentUserIdx(idx)}
            className={`flex flex-col items-center gap-1 min-w-[60px] transition-all ${currentUserIdx === idx ? 'scale-110' : 'opacity-60'}`}
          >
            <div className={`p-1 rounded-full ${currentUserIdx === idx ? 'ring-2 ring-brand-500 ring-offset-2' : ''}`}>
              <img src={p.avatar} alt={p.name} className="w-12 h-12 rounded-full" />
            </div>
            <span className={`text-xs font-medium ${currentUserIdx === idx ? 'text-brand-600' : 'text-gray-500'}`}>
              {p.name}
            </span>
          </button>
        ))}
        <button 
          onClick={handleAddParticipant}
          className="flex flex-col items-center gap-1 min-w-[60px] opacity-60 hover:opacity-100"
        >
          <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
            <UserPlus size={20} />
          </div>
          <span className="text-xs font-medium text-gray-500">Add</span>
        </button>
      </div>

      {/* Item List */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 pb-24">
        <div className="text-sm text-gray-500 mb-2 font-medium">Tap items to assign to <span className="text-brand-600">{activeParticipant.name}</span></div>
        
        {currentSession.items.map((item) => {
          const isAssignedToActive = item.assignedTo.includes(activeParticipant.id);
          return (
            <button
              key={item.id}
              onClick={() => toggleItemAssignment(item.id)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                isAssignedToActive 
                  ? 'bg-brand-50 border-brand-200 shadow-sm' 
                  : 'bg-white border-gray-100 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3 text-left">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  isAssignedToActive ? 'bg-brand-500 border-brand-500' : 'border-gray-300'
                }`}>
                  {isAssignedToActive && <Check size={14} className="text-white" />}
                </div>
                <div>
                  <div className={`font-medium ${isAssignedToActive ? 'text-brand-900' : 'text-gray-800'}`}>
                    {item.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {item.quantity > 1 ? `${item.quantity}x ` : ''}
                    {getAssignedInitials(item.assignedTo)}
                  </div>
                </div>
              </div>
              <div className="font-bold text-gray-900">
                ${item.price.toLocaleString()}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 z-40 max-w-md mx-auto">
        <div className="flex gap-3">
          <button className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2">
            <Share2 size={18} /> Share
          </button>
          <button 
            onClick={() => navigate('/pay')}
            className="flex-[2] py-3 bg-brand-600 text-white rounded-xl font-semibold shadow-lg shadow-brand-200 hover:bg-brand-700 active:scale-95 transition-transform"
          >
            Confirm & Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default Split;