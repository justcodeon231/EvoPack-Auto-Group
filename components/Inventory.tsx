import React, { useState, useMemo } from 'react';
import { Car, BodyType, FuelType, FilterState } from '../types';
import { formatCurrency } from '../lib/utils';

interface InventoryProps {
  cars: Car[];
  onCarClick: (car: Car) => void;
}

const Inventory: React.FC<InventoryProps> = ({ cars, onCarClick }) => {
  const [filters, setFilters] = useState<FilterState>({
    make: '',
    minPrice: 0,
    maxPrice: 20000000,
    bodyType: '',
    fuelType: '',
  });

  const uniqueMakes = useMemo(() => Array.from(new Set(cars.map(c => c.make))), [cars]);

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      if (filters.make && car.make !== filters.make) return false;
      if (car.price < filters.minPrice || car.price > filters.maxPrice) return false;
      if (filters.bodyType && car.bodyType !== filters.bodyType) return false;
      if (filters.fuelType && car.fuelType !== filters.fuelType) return false;
      return true;
    });
  }, [cars, filters]);

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div id="inventory" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="text-evo-500 font-bold text-xs uppercase tracking-widest mb-4 border-b border-neutral-800 pb-2">Filter By</h3>
            
            <div className="space-y-4">
              {/* Make Filter */}
              <div>
                <label className="block text-neutral-500 text-[10px] uppercase tracking-wide mb-1 font-bold">Make</label>
                <select 
                  className="w-full bg-neutral-900 border border-neutral-800 text-white p-3 text-xs rounded focus:border-evo-500 focus:outline-none"
                  value={filters.make}
                  onChange={(e) => handleFilterChange('make', e.target.value)}
                >
                  <option value="">All Makes</option>
                  {uniqueMakes.map(make => <option key={make} value={make}>{make}</option>)}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-neutral-500 text-[10px] uppercase tracking-wide mb-1 font-bold">Max Price</label>
                <input 
                  type="range" 
                  min="500000" 
                  max="10000000" 
                  step="100000"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
                  className="w-full accent-evo-500 h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-right text-evo-500 text-xs font-bold mt-1">{formatCurrency(filters.maxPrice)}</div>
              </div>

              {/* Body Type */}
              <div>
                <label className="block text-neutral-500 text-[10px] uppercase tracking-wide mb-1 font-bold">Body Type</label>
                <select 
                  className="w-full bg-neutral-900 border border-neutral-800 text-white p-3 text-xs rounded focus:border-evo-500 focus:outline-none"
                  value={filters.bodyType}
                  onChange={(e) => handleFilterChange('bodyType', e.target.value)}
                >
                  <option value="">All Types</option>
                  {Object.values(BodyType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

               {/* Fuel Type */}
               <div>
                <label className="block text-neutral-500 text-[10px] uppercase tracking-wide mb-1 font-bold">Fuel Type</label>
                <select 
                  className="w-full bg-neutral-900 border border-neutral-800 text-white p-3 text-xs rounded focus:border-evo-500 focus:outline-none"
                  value={filters.fuelType}
                  onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                >
                  <option value="">All Fuels</option>
                  {Object.values(FuelType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            
            <button 
              onClick={() => setFilters({ make: '', minPrice: 0, maxPrice: 10000000, bodyType: '', fuelType: '' })}
              className="mt-6 w-full py-3 text-[10px] font-bold uppercase tracking-widest text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-600 transition rounded"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Car Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white text-xl font-bold">{filteredCars.length} Vehicles Available</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map(car => (
              <div 
                key={car.id} 
                className="group bg-neutral-900 border border-neutral-900 hover:border-evo-500/50 transition duration-300 cursor-pointer flex flex-col rounded-lg overflow-hidden shadow-lg hover:shadow-evo-500/10"
                onClick={() => onCarClick(car)}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={car.imageUrl} 
                    alt={`${car.make} ${car.model}`} 
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105 group-hover:brightness-110"
                  />
                  <div className="absolute top-3 right-3 bg-black/80 backdrop-blur text-white px-2 py-1 font-bold text-[10px] uppercase tracking-wider rounded">
                    {car.year}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-3">
                    <h4 className="text-evo-500 text-[10px] font-bold uppercase tracking-widest mb-1">{car.make}</h4>
                    <h3 className="text-white font-serif text-xl leading-tight">{car.model}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-neutral-500 text-xs mb-4 mt-auto pt-4 border-t border-neutral-800">
                    <span>{car.mileage.toLocaleString()} km</span>
                    <span className="text-right">{car.fuelType}</span>
                    <span>{car.transmission.split(' ')[0]}</span>
                    <span className="text-right">{car.acceleration}</span>
                  </div>
                  <div className="text-white font-bold text-lg font-mono flex items-center gap-2">
                    <span className="text-evo-500 text-xs">$</span>
                    {formatCurrency(car.price).replace('$', '')}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredCars.length === 0 && (
            <div className="text-center py-20 text-neutral-500">
              <p>No vehicles found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Inventory;