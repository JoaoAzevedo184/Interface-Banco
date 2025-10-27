import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Barcode, Smartphone } from 'lucide-react';
import BackButton from '../components/BackButton';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const [barcode, setBarcode] = useState<string>('');

  const handlePayment = (): void => {
    if (barcode) {
      alert(`Pagamento do boleto ${barcode} realizado com sucesso!`);
      setBarcode('');
      navigate('/home');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <h2 className="text-2xl font-bold text-gray-800">Pagar</h2>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <button className="flex flex-col items-center gap-3 p-6 border-2 border-orange-500 rounded-xl hover:bg-orange-50 transition-colors">
            <Barcode className="text-orange-600" size={32} />
            <span className="font-medium text-gray-800">Código de barras</span>
          </button>
          <button className="flex flex-col items-center gap-3 p-6 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <Smartphone className="text-gray-600" size={32} />
            <span className="font-medium text-gray-800">QR Code</span>
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Digite ou cole o código de barras
          </label>
          <input
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            placeholder="00000.00000 00000.000000 00000.000000 0 00000000000000"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none font-mono"
          />
        </div>

        <button
          onClick={handlePayment}
          disabled={!barcode}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-4 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default Payment;
