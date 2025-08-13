import { Customer } from '../types/Customer';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const fetchCustomers = async (): Promise<Customer[]> => {
  const response = await fetch(`${API_BASE_URL}/customers`);
  if (!response.ok) {
    throw new Error('Failed to fetch customers');
  }
  return response.json();
};

export const adjustWallet = async (
  customerId: string,
  amount: number,
  type: 'credit' | 'debit'
): Promise<Customer> => {
  const response = await fetch(`/api/customers/${customerId}/wallet`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ amount, type }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to adjust wallet');
  }

  return response.json();
};

export const changeCustomerPlan = async (customerId: string, newPlan: string): Promise<Customer> => {
  const response = await fetch(`${API_BASE_URL}/customers/${customerId}/plan`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ plan: newPlan }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to change plan');
  }

  return response.json();
};