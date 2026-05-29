export interface SaaSPlan {
  name: string;
  maxClients: number;
  price: string;
  priceNum: number;
  branches: number;
  features: string[];
}

export interface GymProfile {
  name: string;
  phone: string;
  email: string;
  domain: string;
  logoUrl: string;
  facebook: string;
  instagram: string;
  twitter: string;
  amenities: string[];
}

export interface GymBranch {
  id: string;
  name: string;
  address: string;
  manager: string;
  phone: string;
  memberCount: number;
  status: 'Active' | 'Inactive';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Branch Manager' | 'Receptionist' | 'Trainer Lead';
  branches: string[]; // branch IDs or Names
  status: 'Active' | 'Pending';
}

export interface ConsumerPlan {
  id: string;
  name: string;
  price: number;
  billingPeriod: 'monthly' | 'quarterly' | 'yearly';
  features: string[];
  branchAccess: 'All Branches' | 'Single Branch Only';
}
