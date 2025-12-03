import React, { useState } from 'react';
import { Car, Lead, User, UserRole, BodyType, FuelType } from '../types';
import { generateCarDescription } from '../services/geminiService';
import { formatCurrency, generateId } from '../lib/utils';

interface AdminDashboardProps {
  cars: Car[];
  leads: Lead[];
  users: User[];
  onAddCar: (car: Car) => void;
  onDeleteCar: (id: string) => void;
  onAddSalesperson: (user: User) => void;
  onUpdateSalesperson: (user: User) => void;
  onDeleteSalesperson: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
    cars, leads, users, 
    onAddCar, onDeleteCar, 
    onAddSalesperson, onUpdateSalesperson, onDeleteSalesperson 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'inventory' | 'team'>('overview');
  
  // New Car State
  const [showCarModal, setShowCarModal] = useState(false);
  const [newCar, setNewCar] = useState<Partial<Car>>({
    make: '', model: '', year: new Date().getFullYear(), price: 0, mileage: 0,
    fuelType: FuelType.PETROL, bodyType: BodyType.SUV, transmission: 'Automatic',
    engine: '', power: '', acceleration: '', description: '', imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop',
    status: 'Available'
  });

  // New Staff State
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newStaff, setNewStaff] = useState<Partial<User>>({
    name: '', email: '', title: '', currentSales: 0, targetGoal: 5000000, unitsSold: 0
  });

  // Derived Stats
  const totalRevenue = users.reduce((acc, user) => acc + (user.currentSales || 0), 0);
  const totalUnitsSold = users.reduce((acc, user) => acc + (user.unitsSold || 0), 0);
  const inventoryValue = cars.reduce((acc, car) => acc + car.price, 0);

  const salesTeam = users.filter(u => u.role === UserRole.SALESPERSON).sort((a,b) => (b.currentSales || 0) - (a.currentSales || 0));

  const handleAddCarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCar({ ...newCar, id: generateId() } as Car);
    setShowCarModal(false);
  };

  const handleOpenStaffModal = (user?: User) => {
      if (user) {
          setEditingUser(user);
          setNewStaff({ ...user });
      } else {
          setEditingUser(null);
          setNewStaff({
            name: '', email: '', title: '', currentSales: 0, targetGoal: 5000000, unitsSold: 0
          });
      }
      setShowStaffModal(true);
  };

  const handleStaffSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingUser) {
          onUpdateSalesperson({ ...editingUser, ...newStaff } as User);
      } else {
          onAddSalesperson({
              ...newStaff,
              id: generateId(),
              role: UserRole.SALESPERSON,
              password: 'password',
              imageUrl: `https://i.pravatar.cc/150?u=${generateId()}`
          } as User);
      }
      setShowStaffModal(false);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-neutral-950 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
            <h2 className="text-3xl font-bold mb-1">HQ Command Center</h2>
            <div className="text-neutral-500 text-sm">
                Logged in as: <span className="text-evo-500 font-bold">Administrator</span> (admin)
            </div>
        </div>

        {/* Sub-Nav */}
        <div className="flex items-center gap-2 mb-8 bg-neutral-900/50 p-1 rounded-lg w-fit border border-neutral-900">
            {['overview', 'leads', 'inventory', 'team'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-6 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                        activeTab === tab 
                        ? 'bg-neutral-800 text-white shadow-lg' 
                        : 'text-neutral-500 hover:text-white'
                    }`}
                >
                    {tab === 'leads' ? `My Leads (${leads.length})` : tab === 'inventory' ? `Inventory (${cars.length})` : tab === 'team' ? `Team (${users.length})` : tab}
                </button>
            ))}
        </div>

        {/* --- OVERVIEW TAB --- */}
        {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in-up">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded relative overflow-hidden group">
                        <div className="text-neutral-500 text-xs font-bold uppercase tracking-wider mb-2">Total Revenue (MO)</div>
                        <div className="text-3xl font-bold text-white mb-1">R {(totalRevenue/1000000).toFixed(2)}M</div>
                        <div className="text-green-500 text-xs font-bold flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                            +12.5% vs last month
                        </div>
                        <div className="absolute right-6 top-6 opacity-10 group-hover:opacity-20 transition text-evo-500">
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                    </div>
                    
                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded relative overflow-hidden group">
                        <div className="text-neutral-500 text-xs font-bold uppercase tracking-wider mb-2">Units Sold</div>
                        <div className="text-3xl font-bold text-white mb-4">{totalUnitsSold}</div>
                        <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-blue-500 h-full rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <div className="text-neutral-500 text-[10px] mt-2">65% of monthly target</div>
                        <div className="absolute right-6 top-6 opacity-10 group-hover:opacity-20 transition text-blue-500">
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                        </div>
                    </div>

                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded relative overflow-hidden group">
                        <div className="text-neutral-500 text-xs font-bold uppercase tracking-wider mb-2">Active Inventory Value</div>
                        <div className="text-3xl font-bold text-white mb-1">R {(inventoryValue/1000000).toFixed(2)}M</div>
                        <div className="text-neutral-400 text-xs">{cars.length} vehicles on lot</div>
                        <div className="absolute right-6 top-6 opacity-10 group-hover:opacity-20 transition text-purple-500">
                             <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                    </div>
                </div>

                {/* Team Section */}
                <div className="flex justify-between items-end mt-12 mb-6">
                    <h3 className="text-lg font-bold text-white">Top Closers</h3>
                    <button onClick={() => handleOpenStaffModal()} className="bg-evo-500 hover:bg-evo-400 text-black text-xs font-bold uppercase px-4 py-2 rounded transition">
                        + Add Member
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {salesTeam.slice(0, 3).map((member, idx) => (
                        <div key={member.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded flex flex-col gap-4 relative">
                            {idx < 3 && (
                                <div className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded bg-neutral-800 ${idx === 0 ? 'text-evo-500' : 'text-neutral-400'}`}>
                                    #{idx + 1}
                                </div>
                            )}
                            <div className="flex items-center gap-4">
                                <img src={member.imageUrl} alt={member.name} className="w-12 h-12 rounded-full object-cover border border-neutral-700" />
                                <div>
                                    <div className="font-bold text-white">{member.name}</div>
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
                                <div className="text-xs text-neutral-500 uppercase font-bold">Target (Milestone)</div>
                                <div className="text-white font-mono text-sm">R {(member.targetGoal! / 1000000).toFixed(1)}M</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* --- TEAM TAB --- */}
        {activeTab === 'team' && (
             <div className="animate-fade-in-up">
                 <div className="flex justify-end mb-6">
                    <button 
                        onClick={() => handleOpenStaffModal()}
                        className="bg-evo-500 hover:bg-evo-400 text-black text-xs font-bold uppercase px-6 py-3 rounded transition shadow-lg shadow-evo-500/10"
                    >
                        + Add Member
                    </button>
                 </div>
                 
                 <div className="bg-neutral-900 rounded border border-neutral-800 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-neutral-925 text-neutral-500 text-[10px] font-bold uppercase tracking-wider border-b border-neutral-800">
                                <th className="p-4">Member</th>
                                <th className="p-4">Role / Title</th>
                                <th className="p-4">Sales Performance</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800">
                            {users.map(user => (
                                <tr key={user.id} className="hover:bg-neutral-850 transition">
                                    <td className="p-4">
                                        <div className="flex items-center gap-4">
                                            {user.imageUrl ? (
                                                <img src={user.imageUrl} className="w-10 h-10 rounded-full object-cover border border-neutral-700" />
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-neutral-500 border border-neutral-700">
                                                    {user.name.charAt(0)}
                                                </div>
                                            )}
                                            <div>
                                                <div className="text-white font-bold text-sm">{user.name}</div>
                                                <div className="text-neutral-500 text-xs">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-white text-xs font-bold">{user.role}</div>
                                        {user.title && <div className="text-evo-500 text-[10px] uppercase font-bold">{user.title}</div>}
                                    </td>
                                    <td className="p-4">
                                        {user.role === UserRole.SALESPERSON ? (
                                            <div className="w-full max-w-xs">
                                                <div className="flex justify-between text-[10px] mb-1">
                                                    <span className="text-neutral-400">R {(user.currentSales!/1000000).toFixed(2)}M / R {(user.targetGoal!/1000000).toFixed(1)}M</span>
                                                </div>
                                                <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                                                    <div 
                                                        className="bg-evo-500 h-full rounded-full" 
                                                        style={{ width: `${Math.min(((user.currentSales || 0) / (user.targetGoal || 1)) * 100, 100)}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ) : (
                                            <span className="text-neutral-600 text-xs italic">N/A</span>
                                        )}
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => handleOpenStaffModal(user)} className="text-neutral-500 hover:text-white p-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                            </button>
                                            {user.role !== UserRole.ADMIN && (
                                                <button onClick={() => onDeleteSalesperson(user.id)} className="text-neutral-500 hover:text-red-500 p-1">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                 </div>
            </div>
        )}

        {/* --- INVENTORY TAB --- */}
        {activeTab === 'inventory' && (
            <div className="animate-fade-in-up">
                 <div className="flex justify-end mb-6">
                    <button 
                        onClick={() => setShowCarModal(true)}
                        className="bg-evo-500 hover:bg-evo-400 text-black text-xs font-bold uppercase px-6 py-3 rounded transition shadow-lg shadow-evo-500/10"
                    >
                        + Add Vehicle
                    </button>
                 </div>
                 
                 <div className="bg-neutral-900 rounded border border-neutral-800 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-neutral-925 text-neutral-500 text-[10px] font-bold uppercase tracking-wider border-b border-neutral-800">
                                <th className="p-4">Vehicle</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Mileage</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800">
                            {cars.map(car => (
                                <tr key={car.id} className="hover:bg-neutral-850 transition">
                                    <td className="p-4">
                                        <div className="flex items-center gap-4">
                                            <img src={car.imageUrl} className="w-16 h-10 object-cover rounded bg-neutral-800" />
                                            <div>
                                                <div className="text-white font-bold text-sm">{car.model}</div>
                                                <div className="text-neutral-500 text-xs">{car.year} {car.make}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-1 text-[10px] font-bold uppercase rounded tracking-wider">
                                            {car.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-white font-mono text-sm">R {car.price.toLocaleString()}</td>
                                    <td className="p-4 text-neutral-400 text-sm">{car.mileage.toLocaleString()} km</td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="text-neutral-500 hover:text-white p-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                            </button>
                                            <button onClick={() => onDeleteCar(car.id)} className="text-neutral-500 hover:text-red-500 p-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                 </div>
            </div>
        )}

        {/* --- LEADS TAB --- */}
        {activeTab === 'leads' && (
             <div className="animate-fade-in-up bg-neutral-900 rounded border border-neutral-800 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-neutral-925 text-neutral-500 text-[10px] font-bold uppercase tracking-wider border-b border-neutral-800">
                            <th className="p-4">Customer</th>
                            <th className="p-4">Vehicle Interest</th>
                            <th className="p-4">Assigned Agent</th>
                            <th className="p-4">Value</th>
                            <th className="p-4 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                        {leads.map(lead => {
                             const agent = users.find(u => u.id === lead.salespersonId);
                             return (
                                <tr key={lead.id} className="hover:bg-neutral-850 transition">
                                    <td className="p-4">
                                        <div className="text-white font-bold text-sm">{lead.customerName}</div>
                                        <div className="text-neutral-500 text-xs">{lead.customerEmail}</div>
                                    </td>
                                    <td className="p-4 text-sm text-white">{lead.carName}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            {agent?.imageUrl && <img src={agent.imageUrl} className="w-6 h-6 rounded-full" />}
                                            <span className="text-neutral-300 text-xs">{agent?.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-white font-mono text-sm">R {(lead.value || 0).toLocaleString()}</td>
                                    <td className="p-4 text-right">
                                        <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded border ${
                                            lead.status === 'New' ? 'border-blue-500/30 text-blue-500 bg-blue-500/10' :
                                            lead.status === 'Buying' ? 'border-evo-500/30 text-evo-500 bg-evo-500/10' :
                                            'border-neutral-600 text-neutral-400'
                                        }`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                </tr>
                             )
                        })}
                    </tbody>
                </table>
             </div>
        )}
      </div>

      {/* --- ADD VEHICLE MODAL --- */}
      {showCarModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
            <div className="bg-neutral-900 border border-neutral-800 w-full max-w-2xl rounded-lg shadow-2xl relative">
                <div className="flex justify-between items-center p-6 border-b border-neutral-800">
                    <h3 className="text-xl font-bold text-white">Add New Vehicle</h3>
                    <button onClick={() => setShowCarModal(false)} className="text-neutral-500 hover:text-white">✕</button>
                </div>
                <div className="p-6">
                    <div className="flex gap-6 mb-6">
                        <div className="w-32 h-24 bg-neutral-800 rounded border border-neutral-700 flex flex-col items-center justify-center text-neutral-500 cursor-pointer hover:bg-neutral-750 transition">
                            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                            <span className="text-[10px] uppercase font-bold">Upload</span>
                        </div>
                        <div className="flex-1 bg-neutral-950 border border-neutral-800 border-dashed rounded flex items-center justify-center text-neutral-600 text-xs">
                            Or drag and drop photo here
                        </div>
                    </div>

                    <form onSubmit={handleAddCarSubmit} className="grid grid-cols-2 gap-4">
                        <div className="col-span-1">
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Make</label>
                            <input className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.make} onChange={e => setNewCar({...newCar, make: e.target.value})} />
                        </div>
                        <div className="col-span-1">
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Model</label>
                            <input className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.model} onChange={e => setNewCar({...newCar, model: e.target.value})} />
                        </div>
                        <div className="col-span-1">
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Year</label>
                            <input type="number" className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.year} onChange={e => setNewCar({...newCar, year: Number(e.target.value)})} />
                        </div>
                        <div className="col-span-1">
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Price (R)</label>
                            <input type="number" className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.price} onChange={e => setNewCar({...newCar, price: Number(e.target.value)})} />
                        </div>
                        <div className="col-span-1">
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Status</label>
                            <select className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.status} onChange={e => setNewCar({...newCar, status: e.target.value as any})}>
                                <option value="Available">Available</option>
                                <option value="Sold">Sold</option>
                                <option value="Reserved">Reserved</option>
                            </select>
                        </div>
                        <div className="col-span-1">
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Body Type</label>
                            <select className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.bodyType} onChange={e => setNewCar({...newCar, bodyType: e.target.value as any})}>
                                {Object.values(BodyType).map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                        <div className="col-span-2">
                             <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Mileage</label>
                             <input type="number" className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.mileage} onChange={e => setNewCar({...newCar, mileage: Number(e.target.value)})} />
                        </div>
                         <div className="col-span-2">
                             <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Description</label>
                             <textarea rows={3} className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newCar.description} onChange={e => setNewCar({...newCar, description: e.target.value})} />
                        </div>
                        <div className="col-span-2 flex justify-end gap-3 mt-4">
                            <button type="button" onClick={() => setShowCarModal(false)} className="text-neutral-400 hover:text-white px-4 py-2 text-sm font-bold">Cancel</button>
                            <button type="submit" className="bg-evo-500 hover:bg-evo-400 text-black px-6 py-2 rounded text-sm font-bold uppercase tracking-wider">Save</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
      )}

      {/* --- ADD/EDIT STAFF MODAL --- */}
      {showStaffModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
            <div className="bg-neutral-900 border border-neutral-800 w-full max-w-md rounded-lg shadow-2xl">
                <div className="flex justify-between items-center p-6 border-b border-neutral-800">
                    <h3 className="text-xl font-bold text-white">{editingUser ? 'Edit Team Member' : 'Add Team Member'}</h3>
                    <button onClick={() => setShowStaffModal(false)} className="text-neutral-500 hover:text-white">✕</button>
                </div>
                <div className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-500 border border-neutral-700 overflow-hidden">
                           {editingUser?.imageUrl ? <img src={editingUser.imageUrl} className="w-full h-full object-cover"/> : (
                               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                           )}
                        </div>
                        <button className="text-xs border border-neutral-700 px-3 py-1 rounded text-neutral-400 hover:text-white hover:border-neutral-500 uppercase font-bold">Change Photo</button>
                    </div>

                    <form onSubmit={handleStaffSubmit} className="space-y-4">
                         <div>
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Full Name</label>
                            <input className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newStaff.name} onChange={e => setNewStaff({...newStaff, name: e.target.value})} />
                        </div>
                         <div>
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Role / Title</label>
                            <input className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newStaff.title} onChange={e => setNewStaff({...newStaff, title: e.target.value})} placeholder="e.g. Sales Executive" />
                        </div>
                         <div>
                            <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Email (Login)</label>
                            <input type="email" className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newStaff.email} onChange={e => setNewStaff({...newStaff, email: e.target.value})} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Current Sales (R)</label>
                                <input type="number" className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                    value={newStaff.currentSales} onChange={e => setNewStaff({...newStaff, currentSales: Number(e.target.value)})} />
                            </div>
                             <div>
                                <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Target Goal (R)</label>
                                <input type="number" className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                    value={newStaff.targetGoal} onChange={e => setNewStaff({...newStaff, targetGoal: Number(e.target.value)})} />
                            </div>
                        </div>
                        <div>
                             <label className="text-[10px] uppercase font-bold text-neutral-500 mb-1 block">Units Sold</label>
                             <input type="number" className="w-full bg-black border border-neutral-800 rounded p-2 text-white focus:border-evo-500 outline-none" 
                                value={newStaff.unitsSold} onChange={e => setNewStaff({...newStaff, unitsSold: Number(e.target.value)})} />
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button type="button" onClick={() => setShowStaffModal(false)} className="text-neutral-400 hover:text-white px-4 py-2 text-sm font-bold">Cancel</button>
                            <button type="submit" className="bg-evo-500 hover:bg-evo-400 text-black px-6 py-2 rounded text-sm font-bold uppercase tracking-wider">
                                {editingUser ? 'Update Member' : 'Save Member'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;