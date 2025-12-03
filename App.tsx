import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Inventory from './components/Inventory';
import CarModal from './components/CarModal';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import SalesDashboard from './components/SalesDashboard';
import { MOCK_CARS, MOCK_USERS, MOCK_LEADS } from './constants';
import { Car, User, Lead, UserRole, LeadStatus } from './types';

const App: React.FC = () => {
  // Application State (Mock Database)
  const [cars, setCars] = useState<Car[]>(MOCK_CARS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // UI State
  const [view, setView] = useState<'home' | 'dashboard'>('home');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  // Handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setShowLogin(false);
    setView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('home');
  };

  const handleSubmitLead = (lead: Lead) => {
    setLeads([lead, ...leads]);
  };

  const handleAddCar = (car: Car) => {
    setCars([car, ...cars]);
  };

  const handleDeleteCar = (id: string) => {
      setCars(cars.filter(c => c.id !== id));
  };

  const handleAddSalesperson = (user: User) => {
      setUsers([...users, user]);
  };

  const handleUpdateSalesperson = (updatedUser: User) => {
      setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const handleDeleteSalesperson = (id: string) => {
      setUsers(users.filter(u => u.id !== id));
  };

  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
      setLeads(leads.map(l => l.id === leadId ? { ...l, status } : l));
  };

  // Render Logic
  const renderContent = () => {
    if (view === 'dashboard' && currentUser) {
      if (currentUser.role === UserRole.ADMIN) {
        return (
          <AdminDashboard 
            cars={cars} 
            leads={leads} 
            users={users}
            onAddCar={handleAddCar}
            onDeleteCar={handleDeleteCar}
            onAddSalesperson={handleAddSalesperson}
            onUpdateSalesperson={handleUpdateSalesperson}
            onDeleteSalesperson={handleDeleteSalesperson}
          />
        );
      } else {
        return (
          <SalesDashboard 
            currentUser={currentUser} 
            leads={leads}
            cars={cars}
            users={users}
            onUpdateLeadStatus={handleUpdateLeadStatus}
          />
        );
      }
    }

    // Home View
    return (
      <>
        <Hero />
        <Inventory cars={cars} onCarClick={setSelectedCar} />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-evo-500 selection:text-black">
      <Navbar 
        user={currentUser} 
        onLogout={handleLogout} 
        onLoginClick={() => setShowLogin(true)}
        onLogoClick={() => setView('home')}
        onDashboardClick={() => setView('dashboard')}
      />
      
      <main>
        {renderContent()}
      </main>

      <footer className="bg-neutral-900 border-t border-neutral-800 py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
              <h2 className="text-xl font-serif font-bold text-white tracking-widest mb-4">EVOPACK AUTO GROUP</h2>
              <p className="text-neutral-500 text-sm">© {new Date().getFullYear()} Luxury Automobiles. All rights reserved.</p>
          </div>
      </footer>

      {/* Modals */}
      {selectedCar && (
        <CarModal 
            car={selectedCar} 
            onClose={() => setSelectedCar(null)} 
            salespeople={users.filter(u => u.role === UserRole.SALESPERSON)}
            onSubmitLead={handleSubmitLead}
        />
      )}

      {showLogin && (
          <Login 
            users={users} 
            onLogin={handleLogin} 
            onCancel={() => setShowLogin(false)} 
          />
      )}
    </div>
  );
};

export default App;