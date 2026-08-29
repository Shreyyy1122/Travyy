import type { Expense, Member } from "../types";

export const initialMembers: Member[] = [
  {
    id: "1",
    name: "You",
  },
  {
    id: "2",
    name: "Rahul",
  },
  {
    id: "3",
    name: "Amit",
  },
  {
    id: "4",
    name: "Priya",
  },
];

export const initialExpenses: Expense[] = [
  {
    id: "expense-1",
    title: "Hotel Booking",
    amount: 12000,
    category: "Stay",
    paidBy: "1",
    splitBetween: ["1", "2", "3", "4"],
    createdAt: "Today",
  },
  {
    id: "expense-2",
    title: "Dinner",
    amount: 2400,
    category: "Food",
    paidBy: "2",
    splitBetween: ["1", "2", "3", "4"],
    createdAt: "Today",
  },
  {
    id: "expense-3",
    title: "Airport Taxi",
    amount: 1800,
    category: "Transport",
    paidBy: "3",
    splitBetween: ["1", "2", "3"],
    createdAt: "Yesterday",
  },
];