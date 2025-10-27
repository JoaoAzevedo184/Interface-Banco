import React from 'react';
import { useNavigate } from 'react-router-dom';
import BalanceCard from '../components/BalanceCard';
import QuickActions from '../components/QuickActions';
import CreditCardPreview from '../components/CreditCardPreview';
import TransactionList from '../components/TransactionList';
import { mockData } from '../data/mockData';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <BalanceCard balance={mockData.balance} />
        <QuickActions />
      </div>
      
      <CreditCardPreview amount={mockData.creditCardAmount} />
      
      <TransactionList transactions={mockData.transactions} />
      
      <button
        onClick={() => navigate('/extract')}
        className="w-full bg-white text-orange-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
      >
        Ver extrato completo
      </button>
    </div>
  );
};

export default Home;