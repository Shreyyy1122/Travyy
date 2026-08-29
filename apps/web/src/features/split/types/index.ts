export type ExpenseCategory =
  | "Stay"
  | "Food"
  | "Transport"
  | "Activities"
  | "Shopping"
  | "Flights"
  | "Other";

export interface Member {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  paidBy: string;
  splitBetween: string[];
  createdAt: string;
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export interface MemberBalance {
  memberId: string;
  name: string;
  paid: number;
  owes: number;
  balance: number;
}