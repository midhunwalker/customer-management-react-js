import { useState } from 'react';
import Modal from "../Modal";
import { IndianRupee } from 'lucide-react';
import { adjustWallet } from '../../services/api';
import { Customer } from '../../types/Customer';

interface AdjustWalletModalProps {
  onClose: () => void;
  customer: Customer;
  onWalletUpdated: (updatedCustomer: Customer) => void;
}

const AdjustWalletModal: React.FC<AdjustWalletModalProps> = ({ 
  onClose, 
  customer, 
  onWalletUpdated 
}) => {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleTransaction = async (type: 'credit' | 'debit') => {
    const numericAmount = parseFloat(amount);
    
    if (!amount || isNaN(numericAmount)) {
      setError('Please enter a valid amount');
      return;
    }

    if (numericAmount <= 0) {
      setError('Amount must be positive');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const updatedCustomer = await adjustWallet(customer._id, numericAmount, type);
      onWalletUpdated(updatedCustomer);
      setSuccess(`Wallet successfully ${type === 'credit' ? 'credited' : 'debited'}`);
      setAmount(''); // Clear the input after successful transaction
    } catch (err: any) {
      setError(err.message || 'Failed to adjust wallet');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal title="Adjust Wallet" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <label className="block mb-2 text-sm font-medium">Current Balance</label>
          <div className="flex items-center gap-2 text-xl font-semibold">
            <IndianRupee className="w-5 h-5" />
            <span>{customer.walletBalance.toLocaleString()}</span>
          </div>
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium">Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError('');
              setSuccess('');
            }}
            className="w-full bg-gray-100 border border-gray-300 p-2 rounded mb-1"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          {success && <p className="text-green-500 text-sm mt-1">{success}</p>}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleTransaction('debit')}
            disabled={isLoading || !amount}
            className={`flex-1 px-4 py-2 rounded flex items-center justify-center gap-2 ${
              isLoading || !amount
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-red-100 hover:bg-red-200 text-red-700'
            }`}
          >
            {isLoading ? 'Processing...' : 'Debit'}
          </button>
          <button
            type="button"
            onClick={() => handleTransaction('credit')}
            disabled={isLoading || !amount}
            className={`flex-1 px-4 py-2 rounded flex items-center justify-center gap-2 ${
              isLoading || !amount
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-green-100 hover:bg-green-200 text-green-700'
            }`}
          >
            {isLoading ? 'Processing...' : 'Credit'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AdjustWalletModal;