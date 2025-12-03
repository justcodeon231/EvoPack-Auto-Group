export enum UserRole {
  ADMIN = 'ADMIN',
  SALESPERSON = 'SALESPERSON',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string; // Mock password
  
  // Extended fields for dashboard
  title?: string;
  imageUrl?: string;
  currentSales?: number;
  targetGoal?: number;
  unitsSold?: number;
}

export enum FuelType {
  PETROL = 'Petrol',
  DIESEL = 'Diesel',
  HYBRID = 'Hybrid',
  ELECTRIC = 'Electric',
}

export enum BodyType {
  SEDAN = 'Sedan',
  COUPE = 'Coupe',
  SUV = 'SUV',
  CONVERTIBLE = 'Convertible',
  SPORTS = 'Sports',
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: FuelType;
  bodyType: BodyType;
  transmission: string;
  engine: string;
  power: string; // e.g. "600 hp"
  acceleration: string; // e.g. "3.2s"
  description: string;
  imageUrl: string;
  status: 'Available' | 'Sold' | 'Reserved';
}

export enum LeadStatus {
  NEW = 'New',
  CONTACTED = 'Contacted',
  BUYING = 'Buying',
  PURCHASED = 'Purchased',
  CLOSED = 'Closed',
}

export interface Lead {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  carId: string;
  carName: string; // Denormalized for display ease
  salespersonId: string;
  status: LeadStatus;
  message?: string;
  dateCreated: string;
  value?: number; // Estimated value of the lead
}

export interface FilterState {
  make: string;
  minPrice: number;
  maxPrice: number;
  bodyType: string;
  fuelType: string;
  searchQuery?: string;
}