import React, { useState } from 'react';
import { Car, User, LeadStatus } from '../types';
import { generateId } from '../lib/utils';

interface CarModalProps {
  car: Car | null;
  onClose: () => void;
  salespeople: User[];
  onSubmitLead: (leadData: any) => void;
}

const CarModal: React.FC<CarModalProps> = ({ car, onClose, salespeople, onSubmitLead }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    salespersonId: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!car) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lead = {
      id: generateId(),
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      carId: car.id,
      carName: `${car.make} ${car.model}`,
      salespersonId: formData.salespersonId,
      status: LeadStatus.NEW,
      message: formData.message,
      dateCreated: new Date().toISOString().split('T')[0],
      value: car.price
    };
    onSubmitLead(lead);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative bg-neutral-900 w-full max-w-6xl overflow-hidden shadow-2xl animate-fade-in-up flex flex-col md:flex-row h-[90vh] md:h-auto md:max-h-[90vh]">
        
        {/* Left: Image (Cover) */}
        <div className="w-full md:w-1/2 relative h-48 md:h-auto">
            <img src={car.imageUrl} alt={car.model} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6">
                <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">
                    {car.year} {car.make}<br/>{car.model}
                </h2>
            </div>
        </div>

        {/* Right: Lead Form */}
        <div className="w-full md:w-1/2 bg-neutral-900 border-l border-neutral-800 flex flex-col relative overflow-y-auto">
            {/* Close Button */}
             <button onClick={onClose} className="absolute top-4 right-4 z-20 text-neutral-400 hover:text-white bg-neutral-800 hover:bg-neutral-700 p-2 rounded-full transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div className="p-8 md:p-10 flex-1 flex flex-col justify-center">
                {!submitted ? (
                    <>
                        <div className="flex justify-between items-end mb-8 border-b border-neutral-800 pb-4">
                            <h3 className="text-2xl font-bold text-white uppercase tracking-wide">Request Inquiry</h3>
                            <button onClick={onClose} className="text-neutral-500 text-xs hover:text-white underline decoration-neutral-700">Back to details</button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-[10px] font-bold uppercase text-neutral-500 mb-1 tracking-wider">Full Name</label>
                                <input 
                                    required
                                    name="name"
                                    type="text" 
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-white text-sm focus:border-evo-500 focus:ring-1 focus:ring-evo-500 focus:outline-none transition placeholder-neutral-700"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase text-neutral-500 mb-1 tracking-wider">Email</label>
                                    <input 
                                        required
                                        name="email"
                                        type="email" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-white text-sm focus:border-evo-500 focus:ring-1 focus:ring-evo-500 focus:outline-none transition placeholder-neutral-700"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase text-neutral-500 mb-1 tracking-wider">Phone</label>
                                    <input 
                                        required
                                        name="phone"
                                        type="tel" 
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-white text-sm focus:border-evo-500 focus:ring-1 focus:ring-evo-500 focus:outline-none transition placeholder-neutral-700"
                                        placeholder="+27..."
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase text-neutral-500 mb-1 tracking-wider">Select Salesperson</label>
                                <div className="relative">
                                    <select 
                                        required
                                        name="salespersonId"
                                        value={formData.salespersonId}
                                        onChange={handleChange}
                                        className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-white text-sm focus:border-evo-500 focus:ring-1 focus:ring-evo-500 focus:outline-none transition appearance-none"
                                    >
                                        <option value="">-- Choose an Agent --</option>
                                        {salespeople.map(sp => (
                                            <option key={sp.id} value={sp.id}>{sp.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-3.5 pointer-events-none text-neutral-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div>
                                 <label className="block text-[10px] font-bold uppercase text-neutral-500 mb-1 tracking-wider">Message (Optional)</label>
                                 <textarea 
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-white text-sm focus:border-evo-500 focus:ring-1 focus:ring-evo-500 focus:outline-none transition placeholder-neutral-700"
                                    placeholder={`I am interested in the ${car.year} ${car.make} ${car.model}...`}
                                 />
                            </div>

                            <button 
                                type="submit" 
                                className="w-full bg-evo-500 text-black font-bold text-sm py-4 rounded uppercase tracking-widest hover:bg-evo-400 transition transform active:scale-[0.99]"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                    Send Request
                                </span>
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="text-center py-10 animate-fade-in-up">
                        <div className="w-20 h-20 bg-evo-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-evo-500 border border-evo-500/30">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-3xl font-serif text-white mb-4">Inquiry Sent</h3>
                        <p className="text-neutral-400 mb-8 max-w-sm mx-auto">Your request for the <strong>{car.make} {car.model}</strong> has been forwarded to our team.</p>
                        <button onClick={onClose} className="px-8 py-3 bg-neutral-800 text-white text-xs font-bold uppercase tracking-widest rounded hover:bg-neutral-700 transition">
                            Return to Showroom
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default CarModal;