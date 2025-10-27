import React, { useState } from 'react';
import { Eye, EyeOff, DollarSign } from 'lucide-react';

interface BalanceCardProps {
  balance: number;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ balance }) => {
  const [showBalance, setShowBalance] = useState<boolean>(true);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-1">Saldo em conta</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-800">
              {showBalance 
                ? `R$ ${balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` 
                : 'R$ ••••••'
              }
            </p>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="text-gray-400 hover:text-gray-600"
            >
              {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-xl">
          <DollarSign className="text-white" size={24} />
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
