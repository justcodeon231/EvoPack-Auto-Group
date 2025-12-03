import { Car, BodyType, FuelType, User, UserRole, Lead, LeadStatus } from './types';

export const MOCK_USERS: User[] = [
  { 
    id: 'u1', 
    name: 'Administrator', 
    email: 'admin@evopack.com', 
    role: UserRole.ADMIN, 
    password: 'password',
    imageUrl: 'https://i.pravatar.cc/150?u=admin',
    title: 'General Manager'
  },
  { 
    id: 'u2', 
    name: 'James "The Closer" Sterling', 
    email: 'james@evopack.com', 
    role: UserRole.SALESPERSON, 
    password: 'password',
    imageUrl: 'https://i.pravatar.cc/150?u=james',
    title: 'Senior Sales Executive',
    currentSales: 12500000,
    targetGoal: 15000000,
    unitsSold: 4
  },
  { 
    id: 'u3', 
    name: 'Sarah Vance', 
    email: 'sarah@evopack.com', 
    role: UserRole.SALESPERSON, 
    password: 'password',
    imageUrl: 'https://i.pravatar.cc/150?u=sarah',
    title: 'Luxury Specialist',
    currentSales: 9800000,
    targetGoal: 10000000,
    unitsSold: 3
  },
  { 
    id: 'u4', 
    name: 'Marcus Thorne', 
    email: 'marcus@evopack.com', 
    role: UserRole.SALESPERSON, 
    password: 'password',
    imageUrl: 'https://i.pravatar.cc/150?u=marcus',
    title: 'Performance Consultant',
    currentSales: 4500000,
    targetGoal: 8000000,
    unitsSold: 2
  }
];

export const MOCK_CARS: Car[] = [
  {
    id: 'c1',
    make: 'Lamborghini',
    model: 'Huracán',
    year: 2023,
    price: 6450000,
    mileage: 2800,
    fuelType: FuelType.PETROL,
    bodyType: BodyType.COUPE,
    transmission: '7-Speed Dual Clutch',
    engine: '5.2L V10',
    power: '631 hp',
    acceleration: '2.9s',
    description: 'A pure driving machine. The V10 naturally aspirated engine provides an emotional sound and instant response.',
    imageUrl: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?q=80&w=1000&auto=format&fit=crop',
    status: 'Available'
  },
  {
    id: 'c2',
    make: 'Mercedes-Benz',
    model: 'G63 AMG',
    year: 2025,
    price: 5699990,
    mileage: 7000,
    fuelType: FuelType.PETROL,
    bodyType: BodyType.SUV,
    transmission: '9-Speed Automatic',
    engine: '4.0L V8 Biturbo',
    power: '577 hp',
    acceleration: '4.5s',
    description: 'The definitive luxury off-roader. Iconic design meets modern performance.',
    imageUrl: 'https://images.unsplash.com/photo-1520031441872-265149a9e6bad?q=80&w=1000&auto=format&fit=crop',
    status: 'Available'
  },
  {
    id: 'c3',
    make: 'Rolls-Royce',
    model: 'Cullinan',
    year: 2022,
    price: 7500000,
    mileage: 5000,
    fuelType: FuelType.PETROL,
    bodyType: BodyType.SUV,
    transmission: '8-Speed Automatic',
    engine: '6.75L V12',
    power: '563 hp',
    acceleration: '5.0s',
    description: 'Effortless everywhere. The supreme luxury SUV.',
    imageUrl: 'https://images.unsplash.com/photo-1631295868223-63260951cb28?q=80&w=1000&auto=format&fit=crop',
    status: 'Available'
  },
  {
    id: 'c4',
    make: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2023,
    price: 9500000,
    mileage: 800,
    fuelType: FuelType.HYBRID,
    bodyType: BodyType.SPORTS,
    transmission: '8-Speed Dual Clutch',
    engine: '4.0L V8 + 3 Electric Motors',
    power: '986 hp',
    acceleration: '2.5s',
    description: 'Extreme performance with plug-in hybrid technology.',
    imageUrl: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1000&auto=format&fit=crop',
    status: 'Available'
  },
  {
    id: 'c5',
    make: 'Porsche',
    model: '911 GT3 RS',
    year: 2024,
    price: 5800000,
    mileage: 120,
    fuelType: FuelType.PETROL,
    bodyType: BodyType.SPORTS,
    transmission: '7-Speed PDK',
    engine: '4.0L Flat-6',
    power: '518 hp',
    acceleration: '3.0s',
    description: 'Born from the track. Precision engineering for the road.',
    imageUrl: 'https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=1000&auto=format&fit=crop',
    status: 'Available'
  }
];

export const MOCK_LEADS: Lead[] = [
  {
    id: 'l1',
    customerName: 'Jonathan Davis',
    customerEmail: 'j.davis@corp.com',
    customerPhone: '+27 82 555 0101',
    carId: 'c1',
    carName: 'Lamborghini Huracán',
    salespersonId: 'u2',
    status: LeadStatus.NEW,
    dateCreated: '2023-10-25',
    value: 6450000
  },
  {
    id: 'l2',
    customerName: 'Alice Smith',
    customerEmail: 'alice@example.com',
    customerPhone: '+27 82 555 0102',
    carId: 'c3',
    carName: 'Rolls-Royce Cullinan',
    salespersonId: 'u3',
    status: LeadStatus.BUYING,
    dateCreated: '2023-10-26',
    value: 7500000
  },
  {
    id: 'l3',
    customerName: 'Robert Chang',
    customerEmail: 'r.chang@tech.com',
    customerPhone: '+27 82 555 0199',
    carId: 'c2',
    carName: 'Mercedes-Benz G63 AMG',
    salespersonId: 'u2',
    status: LeadStatus.CONTACTED,
    dateCreated: '2023-10-27',
    value: 5699990
  }
];