export interface Vehicle {
  id: string;
  make: string;
  model: string;
  version: string;
  year: number;
  price: number;
  km: number;
  fuel: string;
  transmission: string;
  image: string;
  type: 'auto' | 'moto' | 'pickup' | 'suv';
  featured?: boolean;
}

export interface MotosanGroup {
  id: string;
  name: string;
  model: string;
  specs: string;
  image: string;
  brand: string;
  members: number;
  maxMembers: number;
  monthlyFee: number;
}

export interface Raffle {
  id: string;
  title: string;
  description: string;
  pricePerTicket: number;
  image: string;
  endsAt: string;
  totalTickets: number;
  soldTickets: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  credits: number;
  points: number;
}
