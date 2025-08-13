// src/components/modals/ApproveCampaignModal.tsx
import { useState } from 'react';
import Modal from "../Modal";
import { CheckCircle } from 'lucide-react';
import { Customer } from '../../types/Customer';

interface ApproveCampaignModalProps {
  customer: Customer;
  onClose: () => void;
  onCampaignsApproved: (updatedCustomer: Customer) => void;
}

const ApproveCampaignModal: React.FC<ApproveCampaignModalProps> = ({ 
  customer, 
  onClose,
  onCampaignsApproved
}) => {
  const [approvalAmount, setApprovalAmount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleApproveCampaign = async () => {
    if (approvalAmount <= 0) {
      setError('Please enter a valid amount greater than 0');
      return;
    }

    if (approvalAmount > (customer.walletBalance ?? 0)) {
      setError('Approval amount exceeds wallet balance');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // In a real app, you would call an API here
      // For now, we'll simulate the update
      const updatedCustomer = {
        ...customer,
        walletBalance: (customer.walletBalance ?? 0) - approvalAmount,
        totalSpent: (customer.totalSpent ?? 0) + approvalAmount,
        campaignsCount: (customer.campaignsCount ?? 0) + 1
      };
      
      onCampaignsApproved(updatedCustomer);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to approve campaign');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal title="Approve Campaign" onClose={onClose}>
      <div className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-medium">Current Total Campaign</label>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span>₹{(customer.campaignsCount ?? 0).toLocaleString()}</span>
          </div>
        </div>

        <div>
          <label htmlFor="approval-amount" className="block mb-2 text-sm font-medium">
            Approval Amount (₹)
          </label>
          <input
            id="approval-amount"
            type="number"
            value={approvalAmount}
            onChange={(e) => {
              setApprovalAmount(Number(e.target.value));
              setError('');
            }}
            className="w-full bg-gray-100 border border-gray-300 p-2 rounded mb-1"
            disabled={isLoading}
            min="1"
            max={customer.walletBalance ?? 0}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApproveCampaign}
            disabled={isLoading || approvalAmount <= 0}
            className={`px-4 py-2 text-white rounded flex items-center justify-center gap-2 ${
              isLoading ? 'bg-green-400' : 'bg-green-500 hover:bg-green-600'
            } ${
              approvalAmount <= 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Approving...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Approve Campaign
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ApproveCampaignModal;