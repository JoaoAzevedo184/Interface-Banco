export interface Transaction {
  id: number;
  title: string;
  desc: string;
  amount: number;
  type: 'in' | 'out';
  date: string;
}

export interface MockData {
  balance: number;
  creditCardAmount: number;
  transactions: Transaction[];
}

export type FilterType = 'all' | 'in' | 'out';