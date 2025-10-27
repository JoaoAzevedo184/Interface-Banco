import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import BackButton from '../components/BackButton';
import { mockData } from '../data/mockData';
import type { FilterType } from '../types';

interface FilterOption {
  value: FilterType;
  label: string;
}

const Extract: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');

  const filterOptions: FilterOption[] = [
    { value: 'all', label: 'Todas' },
    { value: 'in', label: 'Entradas' },
    { value: 'out', label: 'Saídas' },
  ];

  const filteredTransactions = filter === 'all' 
    ? mockData.transactions 
    : mockData.transactions.filter(t => t.type === filter);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <BackButton color="white" />
        <h2 className="text-2xl font-bold text-white">Extrato</h2>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar size={20} />
            <span className="font-medium">Outubro 2025</span>
          </div>
          <div className="flex gap-2">
            {filterOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === option.value
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredTransactions.map(transaction => (
            <div key={transaction.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${transaction.type === 'in' ? 'bg-green-100' : 'bg-red-100'}`}>
                  {transaction.type === 'in' ? '↓' : '↑'}
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-sm">{transaction.title}</p>
                  <p className="text-xs text-gray-500">{transaction.desc}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${transaction.type === 'in' ? 'text-green-600' : 'text-gray-800'}`}>
                  {transaction.type === 'in' ? '+' : ''} R$ {Math.abs(transaction.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-gray-500">{transaction.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Extract;