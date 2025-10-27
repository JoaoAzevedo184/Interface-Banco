import React from 'react';
import TransactionItem from './TransactionItem';
import { type Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  showAll?: boolean;
}

const TransactionList: React.FC<TransactionListProps> = ({ 
  transactions, 
  showAll = false 
}) => {
  const displayTransactions = showAll ? transactions : transactions.slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h3 className="font-bold text-lg text-gray-800 mb-4">
        {showAll ? 'Todas as transações' : 'Últimas transações'}
      </h3>
      <div className="space-y-3">
        {displayTransactions.map(transaction => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </div>
  );
};

export default TransactionList;