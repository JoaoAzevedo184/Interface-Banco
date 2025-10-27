import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';
import BackButton from '../components/BackButton';

const Transfer: React.FC = () => {
  const navigate = useNavigate();
  const [transferAmount, setTransferAmount] = useState<string>('');
  const [transferRecipient, setTransferRecipient] = useState<string>('');

  const handleTransfer = (): void => {
    if (transferAmount && transferRecipient) {
      alert(`Transferência de R$ ${transferAmount} para ${transferRecipient} realizada com sucesso!`);
      setTransferAmount('');
      setTransferRecipient('');
      navigate('/home');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <h2 className="text-2xl font-bold text-gray-800">Transferir</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Para quem você quer transferir?
          </label>
          <input
            type="text"
            value={transferRecipient}
            onChange={(e) => setTransferRecipient(e.target.value)}
            placeholder="Nome ou CPF/CNPJ"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Qual o valor?
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-gray-600 text-lg">R$</span>
            <input
              type="number"
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              placeholder="0,00"
              step="0.01"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-lg outline-none"
            />
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="text-orange-600" size={20} />
            <p className="font-medium text-orange-800">Transferência instantânea</p>
          </div>
          <p className="text-sm text-orange-700">
            O valor será transferido na hora para a conta do destinatário
          </p>
        </div>

        <button
          onClick={handleTransfer}
          disabled={!transferAmount || !transferRecipient}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-4 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default Transfer;
