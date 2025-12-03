import React from 'react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onLoginClick: () => void;
  onLogoClick: () => void;
  onDashboardClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onLoginClick, onLogoClick, onDashboardClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-black/95 border-b border-neutral-900 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={onLogoClick}>
            {/* Logo Icon Placeholder */}
            <div className="w-10 h-10 rounded-full border-2 border-evo-500 flex items-center justify-center bg-neutral-900">
               <span className="text-evo-500 font-bold text-xl">E</span>
            </div>
            <div className="flex flex-col">
                <h1 className="text-2xl font-bold text-white tracking-widest leading-none">
                EVOPACK
                </h1>
                <span className="text-[10px] text-evo-500 font-bold uppercase tracking-[0.3em] leading-none mt-1">
                Auto Group
                </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-8">
            <button 
              onClick={onLogoClick} 
              className="hidden md:block text-neutral-400 hover:text-white text-xs font-bold uppercase tracking-widest transition"
            >
              Showroom
            </button>
            
            {user && (
               <button 
               onClick={onDashboardClick} 
               className="text-evo-500 hover:text-evo-400 text-xs font-bold uppercase tracking-widest transition flex items-center gap-2"
             >
               HQ Portal
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
             </button>
            )}
            
            {user ? (
              <button
                onClick={onLogout}
                className="text-neutral-500 hover:text-white text-xs font-bold uppercase tracking-widest transition flex items-center gap-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            ) : (
              <button
                onClick={onLoginClick}
                className="text-neutral-400 hover:text-white text-xs font-bold uppercase tracking-widest transition"
              >
                Staff Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;