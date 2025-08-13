import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, ChevronUp, CheckCircle, IndianRupee, 
  RefreshCw, TrendingUp, Wallet, Mail, Phone, 
  MapPin, User 
} from 'lucide-react';
import PlanBadge from './PlanBadge';
import StatusIndicator from './StatusIndicator';
import { Customer } from '../types/Customer';
import AdjustWalletModal from "./modals/AdjustWalletModal";
import ChangePlanModal from './modals/ChangePlanModal';
import ViewStatsModal from './modals/ViewStatsModal';
import ApproveCampaignModal from './modals/ApproveCampaignModal';

interface CustomerCardProps {
  customer: Customer;
  onCustomerUpdate: (updatedCustomer: Customer) => void;
}

const CustomerCard: React.FC<CustomerCardProps> = ({ customer, onCustomerUpdate }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeModal, setActiveModal] = useState<null | 'approve' | 'wallet' | 'plan' | 'stats'>(null);
  const [currentCustomer, setCurrentCustomer] = useState<Customer>(() => ({
    // Initialize with defaults for all required fields
    _id: customer._id,
    name: customer.name || 'Unknown Customer',
    email: customer.email || '',
    phone: customer.phone || '',
    address: customer.address || '',
    gender: customer.gender || 'Other',
    plan: customer.plan || 'Bronze',
    status: customer.status || 'Active',
    joinDate: customer.joinDate || '',
    lastActivity: customer.lastActivity || '',
    walletBalance: customer.walletBalance ?? 0,
    totalSpent: customer.totalSpent ?? 0,
    campaignsCount: customer.campaignsCount ?? 0
  }));

  // Update local state when prop changes
  useEffect(() => {
    setCurrentCustomer(prev => ({
      ...prev,
      ...customer,
      walletBalance: customer.walletBalance ?? prev.walletBalance,
      totalSpent: customer.totalSpent ?? prev.totalSpent,
      campaignsCount: customer.campaignsCount ?? prev.campaignsCount
    }));
  }, [customer]);

  const handleWalletUpdated = (updatedCustomer: Customer) => {
    const safeCustomer = {
      ...currentCustomer,
      ...updatedCustomer,
      walletBalance: updatedCustomer.walletBalance ?? currentCustomer.walletBalance
    };
    setCurrentCustomer(safeCustomer);
    onCustomerUpdate(safeCustomer);
  };

  const handlePlanUpdated = (updatedCustomer: Customer) => {
    const completeCustomer = {
      ...currentCustomer,
      ...updatedCustomer,
      plan: updatedCustomer.plan || currentCustomer.plan
    };
    setCurrentCustomer(completeCustomer);
    onCustomerUpdate(completeCustomer);
  };

  const formatCurrency = (value?: number) => {
    return `₹${(value ?? 0).toLocaleString()}`;
  };

  const handleCampaignsApproved = (updatedCustomer: Customer) => {
    const normalizedCustomer = {
      ...currentCustomer,
      ...updatedCustomer,
      walletBalance: updatedCustomer.walletBalance ?? currentCustomer.walletBalance,
      totalSpent: updatedCustomer.totalSpent ?? currentCustomer.totalSpent,
      campaignsCount: updatedCustomer.campaignsCount ?? currentCustomer.campaignsCount
    };
    setCurrentCustomer(normalizedCustomer);
    onCustomerUpdate(normalizedCustomer);
  };

  return (
    <div className="bg-gray-200 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden">
      <div className="p-6">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{currentCustomer.name}</h3>
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <User className="w-4 h-4" />
              <span className="text-sm capitalize">{currentCustomer.gender}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Mail className="w-4 h-4" />
              <span className="text-sm">{currentCustomer.email}</span>
            </div>
            <div className="flex items-center gap-4">
              <PlanBadge plan={currentCustomer.plan} />
              <StatusIndicator status={currentCustomer.status} />
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-2 text-green-600 font-semibold mb-2">
              <Wallet className="w-4 h-4" />
              <span>{formatCurrency(currentCustomer.walletBalance)}</span>
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4" /> Less
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" /> More
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expanded Section */}
        {isExpanded && (
          <div className="border-t border-gray-100 pt-4 animate-in slide-in-from-top-1 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{currentCustomer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{currentCustomer.address}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-gray-500">Joined:</span>
                  <span className="ml-2 font-medium">{currentCustomer.joinDate}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500">Last active:</span>
                  <span className="ml-2 font-medium">{currentCustomer.lastActivity}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-xl font-bold text-blue-600">{currentCustomer.campaignsCount}</div>
                <div className="text-xs text-blue-600">Campaigns</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-xl font-bold text-green-600">{formatCurrency(currentCustomer.totalSpent)}</div>
                <div className="text-xs text-green-600">Total Spent</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-xl font-bold text-purple-600">{formatCurrency(currentCustomer.walletBalance)}</div>
                <div className="text-xs text-purple-600">Balance</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                onClick={() => setActiveModal('approve')}
                className="group flex items-center gap-2 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              >
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-700 group-hover:text-green-800">Approve Campaigns</span>
              </button>
              <button
                onClick={() => setActiveModal('wallet')}
                className="group flex items-center gap-2 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <IndianRupee className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700 group-hover:text-blue-800">Adjust Wallet</span>
              </button>
              <button
                onClick={() => setActiveModal('plan')}
                className="group flex items-center gap-2 p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-orange-700 group-hover:text-orange-800">Change Plan</span>
              </button>
              <button
                onClick={() => setActiveModal('stats')}
                className="group flex items-center gap-2 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
              >
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-700 group-hover:text-purple-800">View Stats</span>
              </button>
            </div>

            {/* Modals */}
            {activeModal === 'wallet' && (
              <AdjustWalletModal 
                customer={currentCustomer}
                onClose={() => setActiveModal(null)}
                onWalletUpdated={handleWalletUpdated}
              />
            )}
            
            {activeModal === 'plan' && (
              <ChangePlanModal 
                customer={currentCustomer}
                onClose={() => setActiveModal(null)}
                onPlanUpdated={handlePlanUpdated}
              />
            )}

            {activeModal === 'stats' && (
              <ViewStatsModal
                customer={currentCustomer}
                onClose={() => setActiveModal(null)}
              />
            )}

            {activeModal === 'approve' && (
              <ApproveCampaignModal 
                customer={currentCustomer}
                onClose={() => setActiveModal(null)}
                onCampaignsApproved={handleCampaignsApproved}
              />
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerCard;