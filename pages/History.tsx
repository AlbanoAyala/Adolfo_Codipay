import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis } from 'recharts';
import { ArrowDownLeft, ArrowUpRight, Filter } from 'lucide-react';

const History: React.FC = () => {
  const data = [
    { name: 'Dining', value: 40000, color: '#8b5cf6' },
    { name: 'Delivery', value: 25000, color: '#10b981' },
    { name: 'Drinks', value: 15000, color: '#f59e0b' },
    { name: 'Others', value: 5000, color: '#9ca3af' },
  ];

  const weeklyData = [
    { name: 'M', amt: 2000 },
    { name: 'T', amt: 4500 },
    { name: 'W', amt: 3000 },
    { name: 'T', amt: 8000 },
    { name: 'F', amt: 12000 },
    { name: 'S', amt: 15000 },
    { name: 'S', amt: 10000 },
  ];

  return (
    <div className="bg-white min-h-full pb-20">
      <div className="px-6 py-6 border-b border-gray-50">
        <h1 className="text-2xl font-bold text-gray-900">Activity</h1>
        <p className="text-gray-500 text-sm">Track your expenses</p>
      </div>

      <div className="p-6">
        {/* Total Spent */}
        <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-xl mb-8">
          <div className="text-gray-400 text-xs font-medium uppercase mb-1">Total Spent (Oct)</div>
          <div className="text-3xl font-bold mb-6">$85.000,00</div>
          
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Bar dataKey="amt" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h3 className="font-bold text-lg text-gray-800 mb-4">Categories</h3>
          <div className="flex items-center gap-4">
            <div className="w-32 h-32 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-400">
                Oct
              </div>
            </div>
            <div className="flex-1 space-y-2">
              {data.map(item => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-bold text-gray-900">${(item.value / 1000).toFixed(0)}k</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transaction List */}
        <div>
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold text-lg text-gray-800">Transactions</h3>
             <button className="p-2 bg-gray-100 rounded-lg text-gray-600">
               <Filter size={16} />
             </button>
          </div>

          <div className="space-y-4">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">
                     <ArrowUpRight size={20} />
                   </div>
                   <div>
                     <div className="font-semibold text-gray-900">Restaurante XYZ</div>
                     <div className="text-xs text-gray-500">Today, 12:30 PM</div>
                   </div>
                 </div>
                 <div className="font-bold text-gray-900">-$12.400</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;