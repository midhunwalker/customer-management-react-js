export interface Customer {
  _id: string;
  name: string;
  gender: 'Male' | 'Female'; 
  email: string;
  phone: string;
  address: string;
  plan: 'Bronze' | 'Silver' | 'Gold';
  status: 'Active' | 'Inactive';
  walletBalance: number;
  joinDate: string;
  lastActivity: string;
  campaignsCount: number;
  totalSpent: number;
}
