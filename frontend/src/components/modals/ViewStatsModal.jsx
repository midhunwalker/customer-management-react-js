// components/modals/ViewStatsModal.jsx
import Modal from '../Modal';

const ViewStatsModal = ({ onClose, customer }) => {
  return (
    <Modal title="Customer Stats" onClose={onClose}>
      <div className="space-y-2">
        <p><strong>Campaigns:</strong> {customer.campaignsCount}</p>
        <p><strong>Total Spent:</strong> ₹{customer.totalSpent}</p>
        <p><strong>Wallet Balance:</strong> ₹{customer.walletBalance}</p>
        <p><strong>Last Active:</strong> {customer.lastActivity}</p>
      </div>
    </Modal>
  );
};

export default ViewStatsModal;
