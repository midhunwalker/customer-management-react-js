import Customer from '../models/Customer.js';

// GET /api/customers
export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ 
      message: 'Failed to fetch customers',
      error: err.message 
    });
  }
};

// PATCH /api/customers/:id/wallet
export const adjustWallet = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, type } = req.body;

    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ message: 'Please enter a valid positive amount' });
    }

    if (!type || (type !== 'credit' && type !== 'debit')) {
      return res.status(400).json({ message: 'Invalid transaction type' });
    }

    const customer = await Customer.findById(id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    if (type === 'debit' && customer.walletBalance < amount) {
      return res.status(400).json({ message: 'Insufficient wallet balance' });
    }

    const updateValue = type === 'credit' ? amount : -amount;
    const updatedCustomer = await Customer.findByIdAndUpdate(
      id,
      { $inc: { walletBalance: updateValue } },
      { new: true, runValidators: true }
    );

    if (!updatedCustomer) {
      return res.status(400).json({ message: 'Failed to update wallet' });
    }

    res.status(200).json(updatedCustomer);
  } catch (err) {
    console.error('Wallet adjustment error:', err);
    res.status(500).json({ 
      message: 'Internal server error',
      error: err.message 
    });
  }
};

export const changePlan = async (req, res) => {
  try {
    const { id } = req.params;
    const { plan } = req.body;

    // Validate plan type
    const validPlans = ['Bronze', 'Silver', 'Gold'];
    if (!validPlans.includes(plan)) {
      return res.status(400).json({ message: 'Invalid plan type' });
    }

    // Update customer plan
    const updatedCustomer = await Customer.findByIdAndUpdate(
      id,
      { plan },
      { new: true, runValidators: true }
    );

    if (!updatedCustomer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    res.status(200).json({
      message: 'Plan updated successfully',
      customer: updatedCustomer
    });
  } catch (err) {
    console.error('Plan change error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
