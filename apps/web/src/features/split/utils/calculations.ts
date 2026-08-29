import type {
  Expense,
  Member,
  MemberBalance,
  Settlement,
} from "../types";

export function getTotalExpense(
  expenses: Expense[]
) {
  return expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );
}

export function calculateBalances(
  members: Member[],
  expenses: Expense[]
): MemberBalance[] {
  return members.map((member) => {
    let paid = 0;
    let owes = 0;

    expenses.forEach((expense) => {
      if (expense.paidBy === member.id) {
        paid += expense.amount;
      }

      if (
        expense.splitBetween.includes(member.id)
      ) {
        owes +=
          expense.amount /
          expense.splitBetween.length;
      }
    });

    return {
      memberId: member.id,
      name: member.name,
      paid,
      owes,
      balance: paid - owes,
    };
  });
}

export function calculateSettlements(
  balances: MemberBalance[]
): Settlement[] {
  const debtors = balances
    .filter((member) => member.balance < -0.01)
    .map((member) => ({
      ...member,
      remaining: Math.abs(member.balance),
    }));

  const creditors = balances
    .filter((member) => member.balance > 0.01)
    .map((member) => ({
      ...member,
      remaining: member.balance,
    }));

  const settlements: Settlement[] = [];

  let debtorIndex = 0;
  let creditorIndex = 0;

  while (
    debtorIndex < debtors.length &&
    creditorIndex < creditors.length
  ) {
    const debtor = debtors[debtorIndex];
    const creditor = creditors[creditorIndex];

    const amount = Math.min(
      debtor.remaining,
      creditor.remaining
    );

    settlements.push({
      from: debtor.name,
      to: creditor.name,
      amount,
    });

    debtor.remaining -= amount;
    creditor.remaining -= amount;

    if (debtor.remaining < 0.01) {
      debtorIndex++;
    }

    if (creditor.remaining < 0.01) {
      creditorIndex++;
    }
  }

  return settlements;
}

export function getCategoryTotals(
  expenses: Expense[]
) {
  return expenses.reduce<
    Record<string, number>
  >((totals, expense) => {
    totals[expense.category] =
      (totals[expense.category] || 0) +
      expense.amount;

    return totals;
  }, {});
}
