import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone } from 'lucide-react';

interface CreditCardPreviewProps {
  amount: number;
}

const CreditCardPreview: React.FC<CreditCardPreviewProps> = ({ amount }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate('/cards')}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 text-white cursor-pointer hover:scale-105 transition-transform"
    >
      <div className="flex justify-between items-start mb-8">
        <div>
          <p className="text-sm text-gray-400 mb-1">Cartão de Crédito</p>
          <p className="text-2xl font-bold">
            R$ {amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-gray-400 mt-1">Fatura atual</p>
        </div>
        <Smartphone className="text-gray-400" size={24} />
      </div>
      <div className="space-y-2">
        <p className="text-sm text-gray-400">•••• •••• •••• 8547</p>
        <p className="text-xs text-gray-500">RAFAEL SANTOS</p>
      </div>
    </div>
  );
};

export default CreditCardPreview;