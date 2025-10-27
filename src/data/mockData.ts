import { type MockData } from '../types';

export const mockData: MockData = {
  balance: 12450.80,
  creditCardAmount: 1450.00,
  transactions: [
    { id: 1, title: 'Transferência recebida', desc: 'João Silva', amount: 500.00, type: 'in', date: '25/10' },
    { id: 2, title: 'Pagamento cartão', desc: 'Fatura 10/2025', amount: -850.00, type: 'out', date: '24/10' },
    { id: 3, title: 'Compra débito', desc: 'Supermercado Zona Sul', amount: -235.50, type: 'out', date: '23/10' },
    { id: 4, title: 'PIX recebido', desc: 'Maria Santos', amount: 150.00, type: 'in', date: '22/10' },
    { id: 5, title: 'Pagamento conta', desc: 'Energia elétrica', amount: -180.00, type: 'out', date: '21/10' },
    { id: 6, title: 'Compra débito', desc: 'Farmácia São João', amount: -85.50, type: 'out', date: '20/10' },
    { id: 7, title: 'PIX enviado', desc: 'Pedro Costa', amount: -200.00, type: 'out', date: '19/10' },
  ]
};

