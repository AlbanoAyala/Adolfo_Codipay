export interface BillItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  assignedTo: string[]; // Array of participant IDs
}

export interface Participant {
  id: string;
  name: string;
  avatar: string; // URL or color code
  isCurrentUser: boolean;
}

export interface BillSession {
  id: string;
  status: 'scanning' | 'splitting' | 'paying' | 'completed';
  items: BillItem[];
  subtotal: number;
  tax: number;
  total: number;
  participants: Participant[];
  tipPercentage: number;
  currency: string;
}

export enum SplitMode {
  ITEM = 'ITEM',
  EQUAL = 'EQUAL',
  PERCENTAGE = 'PERCENTAGE'
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string; // Lucide icon name or image url
  color: string;
}

export interface ExpenseRecord {
  id: string;
  date: string;
  amount: number;
  location: string;
  category: string;
}