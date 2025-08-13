import React, { useState, useEffect, useMemo } from 'react';
import { Search, Users } from 'lucide-react';
import Sidebar from '../components/common/Sidebar';
import CustomerCard from '../components/CustomerCard';
import LoadingScreen from '../components/LoadingScreen';
import ErrorScreen from '../components/ErrorScreen';
import { fetchCustomers } from '../services/api';
import { Customer } from '../types/Customer';

const districtsOfKerala = [
  'Alappuzha', 'Ernakulam', 'Idukki', 'Kannur', 'Kasaragod', 'Kollam', 'Kottayam',
  'Kozhikode', 'Malappuram', 'Palakkad', 'Pathanamthitta', 'Thiruvananthapuram', 'Thrissur', 'Wayanad'
];

const Dashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const data = await fetchCustomers();
        setCustomers(data);
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load customers. Please try again later.');
        setIsLoading(false);
      }
    };

    loadCustomers();
  }, []);

  const handleCustomerUpdate = (updatedCustomer: Customer) => {
    setCustomers(prevCustomers => 
      prevCustomers.map(c => 
        c._id === updatedCustomer._id ? updatedCustomer : c
      )
    );
  };

  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPlan = !selectedPlan || customer.plan === selectedPlan;
      const matchesStatus = !selectedStatus || customer.status === selectedStatus;
      const matchesGender = !selectedGender || customer.gender === selectedGender;
      const matchesDistrict = !selectedDistrict || customer.address.includes(selectedDistrict);
      return matchesSearch && matchesPlan && matchesStatus && matchesGender && matchesDistrict;
    });
  }, [customers, searchTerm, selectedPlan, selectedStatus, selectedGender, selectedDistrict]);

  if (isLoading) return <LoadingScreen />;
  if (error) return <ErrorScreen error={error} />;

  return (
    <div className="min-h-screen bg-gray-400">
      <Sidebar />
      <div className="lg:ml-64">
        <header className="bg-gray-400 border-b border-gray-300 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Customer Management</h1>
              <p className="text-gray-600 mt-1">Manage and track your customers</p>
            </div>
            <div className="text-sm text-white">
              {filteredCustomers.length} customers
            </div>
          </div>
        </header>

        <div className="px-6 py-4 bg-gray-400 border-b border-gray-300">
          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search customers by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <select value={selectedPlan} onChange={(e) => setSelectedPlan(e.target.value)} className="px-4 py-2 border rounded-lg bg-gray-300 min-w-32">
              <option value="">All Plans</option>
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
            </select>

            <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="px-4 py-2 border rounded-lg bg-gray-300 min-w-32">
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <select value={selectedGender} onChange={(e) => setSelectedGender(e.target.value)} className="px-4 py-2 border rounded-lg bg-gray-300 min-w-32">
              <option value="">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <select value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)} className="px-4 py-2 border rounded-lg bg-gray-300 min-w-32">
              <option value="">All Districts</option>
              {districtsOfKerala.map(district => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCustomers.map(customer => (
              <CustomerCard 
                key={customer._id} 
                customer={customer}
                onCustomerUpdate={handleCustomerUpdate}
              />
            ))}
          </div>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No customers found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;