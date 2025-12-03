import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  users: User[]; // Passed from App state to ensure consistency
  onCancel: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, users, onCancel }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError('Invalid credentials. (Hint: Use mock data from constants.ts)');
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 p-8 shadow-2xl relative animate-fade-in-up">
        <button onClick={onCancel} className="absolute top-4 right-4 text-neutral-500 hover:text-white">✕</button>
        
        <div className="text-center mb-8">
            <h2 className="text-2xl font-serif text-white tracking-widest mb-2">STAFF ACCESS</h2>
            <p className="text-neutral-500 text-sm">Secure Entry for Evopack Auto Group</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs uppercase text-neutral-500 mb-1">Email ID</label>
            <input 
              type="email" 
              className="w-full bg-black border border-neutral-700 p-3 text-white focus:border-evo-500 outline-none transition"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@evopack.com"
            />
          </div>
          
          <div>
            <label className="block text-xs uppercase text-neutral-500 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full bg-black border border-neutral-700 p-3 text-white focus:border-evo-500 outline-none transition"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="password"
            />
          </div>

          {error && <p className="text-red-500 text-xs text-center">{error}</p>}

          <button className="w-full bg-white text-black font-bold py-3 hover:bg-neutral-200 transition uppercase tracking-widest text-sm">
            Authenticate
          </button>
        </form>
        
        <div className="mt-6 pt-6 border-t border-neutral-800 text-center">
            <p className="text-xs text-neutral-600">
                Demo Accounts:<br/>
                admin@evopack.com / password<br/>
                james@evopack.com / password
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;