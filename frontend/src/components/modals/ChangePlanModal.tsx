import { useState } from 'react';
import Modal from "../Modal";
import { RefreshCw } from 'lucide-react';
import { Customer } from '../../types/Customer';
import { changeCustomerPlan } from '../../services/api';

const PLAN_OPTIONS = ['Bronze', 'Silver', 'Gold'] as const;
type PlanType = typeof PLAN_OPTIONS[number];

interface ChangePlanModalProps {
  customer: Customer;
  onClose: () => void;
  onPlanUpdated: (updatedCustomer: Customer) => void;
}

const ChangePlanModal: React.FC<ChangePlanModalProps> = ({ 
  customer, 
  onClose,
  onPlanUpdated
}) => {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(customer.plan);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlanChange = async () => {
    if (selectedPlan === customer.plan) {
      setError('Please select a different plan');
      return;
    }
  
    setIsLoading(true);
    setError('');
  
    try {
      const updatedCustomer = await changeCustomerPlan(customer._id, selectedPlan);
      // Ensure the response contains all required fields
      const completeCustomer = {
        ...customer,
        ...updatedCustomer,
        plan: selectedPlan
      };
      onPlanUpdated(completeCustomer);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update plan');
      console.error('Plan change error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal title="Change Subscription Plan" onClose={onClose}>
      <div className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-medium">Current Plan</label>
          <div className="flex items-center gap-2 text-lg font-semibold capitalize">
            <RefreshCw className="w-5 h-5 text-orange-500" />
            <span>{customer.plan}</span>
          </div>
        </div>

        <div>
          <label htmlFor="plan-select" className="block mb-2 text-sm font-medium">
            Select New Plan
          </label>
          <select
            id="plan-select"
            value={selectedPlan}
            onChange={(e) => {
              setSelectedPlan(e.target.value as PlanType);
              setError('');
            }}
            className="w-full bg-gray-100 border border-gray-300 p-2 rounded mb-1 capitalize"
            disabled={isLoading}
          >
            {PLAN_OPTIONS.map((plan) => (
              <option key={plan} value={plan} className="capitalize">
                {plan}
              </option>
            ))}
          </select>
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
            onClick={handlePlanChange}
            disabled={isLoading || selectedPlan === customer.plan}
            className={`px-4 py-2 text-white rounded flex items-center justify-center gap-2 ${
              isLoading ? 'bg-orange-400' : 'bg-orange-500 hover:bg-orange-600'
            } ${
              selectedPlan === customer.plan ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </>
            ) : (
              'Confirm Change'
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ChangePlanModal;