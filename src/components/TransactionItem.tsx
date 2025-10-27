import React from 'react';
import { TrendingUp, ShoppingBag } from 'lucide-react';
import type { Transaction } from '../types';

interface TransactionItemProps {
  transaction: Transaction;
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const { title, desc, amount, type, date } = transaction;

  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ${type === 'in' ? 'bg-green-100' : 'bg-red-100'}`}>
          {type === 'in' ? 
            <TrendingUp className="text-green-600" size={20} /> :
            <ShoppingBag className="text-red-600" size={20} />
          }
        </div>
        <div>
          <p className="font-medium text-gray-800 text-sm">{title}</p>
          <p className="text-xs text-gray-500">{desc}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-semibold ${type === 'in' ? 'text-green-600' : 'text-gray-800'}`}>
          {type === 'in' ? '+' : ''} R$ {Math.abs(amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
    </div>
  );
};

export default TransactionItem;