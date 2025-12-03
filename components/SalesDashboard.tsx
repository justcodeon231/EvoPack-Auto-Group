import React, { useState } from 'react';
import { Lead, LeadStatus, User, Car, UserRole } from '../types';

interface SalesDashboardProps {
  currentUser: User;
  leads: Lead[];
  cars: Car[];
  users: User[];
  onUpdateLeadStatus: (leadId: string, status: LeadStatus) => void;
}

const SalesDashboard: React.FC<SalesDashboardProps> = ({ currentUser, leads, cars, users, onUpdateLeadStatus }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'inventory'>('overview');
  
  const myLeads = leads.filter(l => l.salespersonId === currentUser.id);

  // Pipeline Logic
  const closedValue = myLeads.filter(l => l.status === LeadStatus.PURCHASED).reduce((acc, l) => acc + (l.value || 0), 0);
  const discussionValue = myLeads.filter(l => l.status === LeadStatus.BUYING || l.status === LeadStatus.CONTACTED).reduce((acc, l) => acc + (l.value || 0), 0);
  const potentialValue = myLeads.filter(l => l.status === LeadStatus.NEW).reduce((acc, l) => acc + (l.value || 0), 0);

  // Leaderboard Logic
  const leaderboard = users
    .filter(u => u.role === UserRole.SALESPERSON)
    .sort((a, b) => (b.currentSales || 0) - (a.currentSales || 0));

  const formatMillions = (val: number) => `R ${(val / 1000000).toFixed(2)}M`;

  return (
    <div className="min-h-[calc(100vh-80px)] bg-neutral-950 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
            <h2 className="text-3xl font-bold mb-1">Sales Dashboard</h2>
            <div className="text-neutral-500 text-sm">
                Logged in as: <span className="text-evo-500 font-bold">{currentUser.name}</span> (salesperson)
            </div>
        </div>

        {/* Sub-Nav */}
        <div className="flex items-center gap-2 mb-8 bg-neutral-900/50 p-1 rounded-lg w-fit border border-neutral-900">
            <button 
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all flex items-center gap-2 ${activeTab === 'overview' ? 'bg-neutral-800 text-white shadow-lg' : 'text-neutral-500 hover:text-white'}`}
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                Overview
            </button>
            <button 
                onClick={() => setActiveTab('inventory')}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all flex items-center gap-2 ${activeTab === 'inventory' ? 'bg-neutral-800 text-white shadow-lg' : 'text-neutral-500 hover:text-white'}`}
            >
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                Inventory
                <span className="bg-neutral-700 text-neutral-300 text-[10px] px-1.5 py-0.5 rounded-full">{cars.length}</span>
            </button>
        </div>

        {/* --- OVERVIEW TAB (Includes Stats + Leaderboard + Leads List) --- */}
        {activeTab === 'overview' && (
            <div className="animate-fade-in-up space-y-8">
                {/* Pipeline Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded relative overflow-hidden">
                        <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-2">Closed Deals</div>
                        <div className="text-2xl font-bold text-white mb-1">{formatMillions(closedValue)}</div>
                        <div className="text-green-500 text-xs font-bold">Won Revenue</div>
                        <div className="absolute right-4 top-4 text-green-900/40">
                            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        </div>
                    </div>

                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded relative overflow-hidden">
                        <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-2">In Discussion</div>
                        <div className="text-2xl font-bold text-white mb-1">{formatMillions(discussionValue)}</div>
                        <div className="text-evo-500 text-xs font-bold">Active Pipeline</div>
                        <div className="absolute right-4 top-4 text-evo-900/20">
                            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" /><path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" /></svg>
                        </div>
                    </div>

                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded relative overflow-hidden">
                        <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-2">To Contact</div>
                        <div className="text-2xl font-bold text-white mb-1">{formatMillions(potentialValue)}</div>
                        <div className="text-blue-500 text-xs font-bold">Potential Revenue</div>
                        <div className="absolute right-4 top-4 text-blue-900/30">
                            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                        </div>
                    </div>
                </div>

                {/* Leaderboard Section */}
                <div>
                   <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-evo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                      Performance Leaderboard
                   </h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {leaderboard.map((member, idx) => {
                        const isMe = member.id === currentUser.id;
                        return (
                          <div 
                            key={member.id} 
                            className={`bg-neutral-900 border p-6 rounded flex flex-col gap-4 relative transition-all
                              ${isMe ? 'border-evo-500 shadow-[0_0_15px_rgba(255,159,28,0.15)] bg-neutral-900/80' : 'border-neutral-800 opacity-80 hover:opacity-100'}
                            `}
                          >
                              {idx < 3 && (
                                  <div className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded bg-neutral-800 ${idx === 0 ? 'text-evo-500' : 'text-neutral-400'}`}>
                                      #{idx + 1}
                                  </div>
                              )}
                              
                              {isMe && (
                                <div className="absolute top-4 left-4 text-[10px] font-bold bg-evo-500 text-black px-2 py-0.5 rounded uppercase tracking-wider">
                                  You
                                </div>
                              )}

                              <div className="flex items-center gap-4 mt-2">
                                  <img src={member.imageUrl} alt={member.name} className={`w-12 h-12 rounded-full object-cover border-2 ${isMe ? 'border-evo-500' : 'border-neutral-700'}`} />
                                  <div>
                                      <div className={`font-bold ${isMe ? 'text-white' : 'text-neutral-300'}`}>{member.name}</div>
                                      <div className="text-[10px] text-evo-500 uppercase font-bold tracking-wider">{member.title}</div>
                                  </div>
                              </div>
                              
                              <div>
                                  <div className="flex justify-between text-xs mb-2">
                                      <span className="text-neutral-500">Current Revenue</span>
                                      <span className="text-white font-bold">R {(member.currentSales! / 1000000).toFixed(2)}M</span>
                                  </div>
                                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                                      <div 
                                          className="bg-evo-500 h-full rounded-full transition-all duration-1000" 
                                          style={{ width: `${Math.min(((member.currentSales || 0) / (member.targetGoal || 1)) * 100, 100)}%` }}
                                      ></div>
                                  </div>
                              </div>

                              <div className="flex justify-between items-center bg-neutral-950 p-3 rounded border border-neutral-800">
                                  <div className="text-xs text-neutral-500 uppercase font-bold">Target</div>
                                  <div className="text-white font-mono text-sm">R {(member.targetGoal! / 1000000).toFixed(1)}M</div>
                              </div>
                          </div>
                        );
                      })}
                   </div>
                </div>

                {/* Leads List (Merged into Overview) */}
                <div className="bg-neutral-900 border border-neutral-800 rounded">
                    <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
                         <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-evo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                            <h3 className="text-xs text-white font-bold uppercase tracking-wider">My Active Leads</h3>
                         </div>
                         <span className="text-[10px] text-neutral-500">{myLeads.length} Records found</span>
                    </div>
                    
                    {myLeads.length === 0 ? (
                        <div className="p-20 text-center text-neutral-500 flex flex-col items-center justify-center">
                            <svg className="w-16 h-16 mb-4 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            <p className="text-neutral-500 text-sm">No leads found matching your criteria.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-neutral-800">
                            {myLeads.map(lead => (
                                <div key={lead.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between hover:bg-neutral-850 transition group gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 font-bold shrink-0">
                                            {lead.customerName.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-sm text-white font-bold">{lead.customerName}</div>
                                            <div className="text-xs text-neutral-500">{lead.carName}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 justify-between md:justify-end flex-1">
                                        <div className="text-right hidden sm:block">
                                            <div className="text-xs text-neutral-400">{lead.customerEmail}</div>
                                            <div className="text-[10px] text-neutral-600">{lead.dateCreated}</div>
                                        </div>
                                        <select 
                                            className={`bg-black border border-neutral-800 text-xs p-2 rounded focus:border-evo-500 outline-none cursor-pointer font-bold uppercase tracking-wide
                                                ${lead.status === 'New' ? 'text-blue-500 border-blue-900' : 
                                                  lead.status === 'Buying' ? 'text-evo-500 border-evo-900' : 
                                                  lead.status === 'Purchased' ? 'text-green-500 border-green-900' : 'text-neutral-400'}
                                            `}
                                            value={lead.status}
                                            onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)}
                                        >
                                            {Object.values(LeadStatus).map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* --- INVENTORY TAB --- */}
        {activeTab === 'inventory' && (
             <div className="bg-neutral-900 border border-neutral-800 rounded animate-fade-in-up overflow-hidden">
                <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-evo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        <h3 className="text-xs text-white font-bold uppercase tracking-wider">Showroom Inventory</h3>
                     </div>
                </div>
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-neutral-950 text-neutral-500 text-[10px] font-bold uppercase tracking-wider border-b border-neutral-800">
                            <th className="p-4">Vehicle</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Specs</th>
                            <th className="p-4 text-right">Price</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                        {cars.map(car => (
                            <tr key={car.id} className="hover:bg-neutral-850 transition">
                                <td className="p-4">
                                    <div className="flex items-center gap-4">
                                        <img src={car.imageUrl} className="w-12 h-8 object-cover rounded bg-neutral-800" />
                                        <div>
                                            <div className="text-white font-bold text-xs">{car.model}</div>
                                            <div className="text-neutral-500 text-[10px]">{car.year} {car.make}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-1 text-[10px] font-bold uppercase rounded tracking-wider">
                                        {car.status}
                                    </span>
                                </td>
                                <td className="p-4 text-neutral-400 text-xs">
                                    {car.mileage.toLocaleString()} km • {car.fuelType}
                                </td>
                                <td className="p-4 text-right text-white font-mono text-xs">R {car.price.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        )}

      </div>
    </div>
  );
};

export default SalesDashboard;