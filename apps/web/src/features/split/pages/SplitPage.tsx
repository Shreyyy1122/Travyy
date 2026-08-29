import { useMemo, useState } from "react";
import { ArrowLeft, Plus, ReceiptText, Users, Wallet, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Expense = {
  id: string;
  title: string;
  amount: number;
  paidBy: string;
};

export default function SplitPage() {
  const navigate = useNavigate();

  const [groupCreated, setGroupCreated] = useState(false);

  const [groupName, setGroupName] = useState("");

  const [memberInput, setMemberInput] = useState("");

  const [members, setMembers] = useState<string[]>([]);

  const [showCreateGroup, setShowCreateGroup] = useState(false);

  const [showAddExpense, setShowAddExpense] = useState(false);

  const [expenses, setExpenses] = useState<Expense[]>([]);

  const [expenseTitle, setExpenseTitle] = useState("");

  const [expenseAmount, setExpenseAmount] = useState("");

  const [paidBy, setPaidBy] = useState("");

  /* ============================================================
     ADD MEMBER
  ============================================================ */

  function addMember() {
    const name = memberInput.trim();

    if (!name) return;

    if (members.includes(name)) {
      return;
    }

    setMembers((prev) => [...prev, name]);

    setMemberInput("");
  }

  /* ============================================================
     REMOVE MEMBER
  ============================================================ */

  function removeMember(name: string) {
    setMembers((prev) =>
      prev.filter((member) => member !== name)
    );
  }

  /* ============================================================
     CREATE GROUP
  ============================================================ */

  function createGroup() {
    if (!groupName.trim()) {
      alert("Please enter a group name");
      return;
    }

    if (members.length < 2) {
      alert("Please add at least 2 group members");
      return;
    }

    setGroupCreated(true);

    setShowCreateGroup(false);

    setPaidBy(members[0]);
  }

  /* ============================================================
     ADD EXPENSE
  ============================================================ */

  function addExpense() {
    const amount = Number(expenseAmount);

    if (!expenseTitle.trim()) {
      alert("Please enter expense title");
      return;
    }

    if (!amount || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (!paidBy) {
      alert("Please select who paid");
      return;
    }

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      title: expenseTitle,
      amount,
      paidBy,
    };

    setExpenses((prev) => [...prev, newExpense]);

    setExpenseTitle("");

    setExpenseAmount("");

    setShowAddExpense(false);
  }

  /* ============================================================
     TOTAL EXPENSE
  ============================================================ */

  const totalExpense = useMemo(() => {
    return expenses.reduce(
      (total, expense) => total + expense.amount,
      0
    );
  }, [expenses]);

  /* ============================================================
     MEMBER BALANCES
  ============================================================ */

  const balances = useMemo(() => {
    const result: Record<string, number> = {};

    members.forEach((member) => {
      result[member] = 0;
    });

    expenses.forEach((expense) => {
      if (!members.length) return;

      const share = expense.amount / members.length;

      members.forEach((member) => {
        result[member] -= share;
      });

      result[expense.paidBy] += expense.amount;
    });

    return result;
  }, [expenses, members]);

  /* ============================================================
     SIMPLE SETTLEMENTS
  ============================================================ */

  const settlements = useMemo(() => {
    const creditors = Object.entries(balances)
      .filter(([, balance]) => balance > 0.01)
      .map(([name, amount]) => ({
        name,
        amount,
      }));

    const debtors = Object.entries(balances)
      .filter(([, balance]) => balance < -0.01)
      .map(([name, amount]) => ({
        name,
        amount: Math.abs(amount),
      }));

    const result: {
      from: string;
      to: string;
      amount: number;
    }[] = [];

    let debtorIndex = 0;
    let creditorIndex = 0;

    while (
      debtorIndex < debtors.length &&
      creditorIndex < creditors.length
    ) {
      const debtor = debtors[debtorIndex];

      const creditor = creditors[creditorIndex];

      const amount = Math.min(
        debtor.amount,
        creditor.amount
      );

      result.push({
        from: debtor.name,
        to: creditor.name,
        amount,
      });

      debtor.amount -= amount;

      creditor.amount -= amount;

      if (debtor.amount < 0.01) {
        debtorIndex++;
      }

      if (creditor.amount < 0.01) {
        creditorIndex++;
      }
    }

    return result;
  }, [balances]);

  return (
    <main className="min-h-screen bg-[#020817] text-white">
      {/* ========================================================
          HEADER
      ======================================================== */}

      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#07101f]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="rounded-xl border border-slate-700 p-2 transition hover:border-cyan-400 hover:bg-slate-800"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
                Travyy
              </p>

              <h1 className="text-2xl font-bold">
                Smart Expense Split
              </h1>
            </div>
          </div>

          {groupCreated && (
            <button
              onClick={() => setShowAddExpense(true)}
              className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <Plus size={18} />
              Add Expense
            </button>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* ======================================================
            HERO
        ====================================================== */}

        {!groupCreated && (
          <section className="mb-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
              <ReceiptText size={16} />

              Smart group travel expenses
            </div>

            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Split travel expenses
              <span className="block text-cyan-400">
                without the confusion.
              </span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              Track group travel expenses, see who paid for
              what and calculate the simplest settlement
              between travellers.
            </p>
          </section>
        )}

        {/* ======================================================
            STATS
        ====================================================== */}

        <section className="grid gap-5 md:grid-cols-3">
          {/* TOTAL */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
                <Wallet size={24} />
              </div>

              <span className="text-sm text-slate-500">
                Current trip
              </span>
            </div>

            <p className="mt-6 text-sm text-slate-400">
              Total expenses
            </p>

            <h3 className="mt-1 text-3xl font-bold">
              ₹{totalExpense.toLocaleString("en-IN")}
            </h3>
          </div>

          {/* MEMBERS */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
              <Users size={24} />
            </div>

            <p className="mt-6 text-sm text-slate-400">
              Group members
            </p>

            <h3 className="mt-1 text-3xl font-bold">
              {members.length}
            </h3>
          </div>

          {/* EXPENSE COUNT */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
              <ReceiptText size={24} />
            </div>

            <p className="mt-6 text-sm text-slate-400">
              Expenses added
            </p>

            <h3 className="mt-1 text-3xl font-bold">
              {expenses.length}
            </h3>
          </div>
        </section>

        {/* ======================================================
            EMPTY STATE
        ====================================================== */}

        {!groupCreated && (
          <section className="mt-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-[#07101f] p-8 md:p-12">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                <Users size={30} />
              </div>

              <h2 className="mt-6 text-2xl font-bold">
                Start your first expense group
              </h2>

              <p className="mt-3 leading-7 text-slate-400">
                Create a travel group, add your friends and
                start tracking hotels, food, transport and
                activity expenses.
              </p>

              <button
                onClick={() => setShowCreateGroup(true)}
                className="mt-7 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Create Expense Group
              </button>
            </div>
          </section>
        )}

        {/* ======================================================
            GROUP DASHBOARD
        ====================================================== */}

        {groupCreated && (
          <section className="mt-8 grid gap-6 lg:grid-cols-3">
            {/* LEFT */}

            <div className="lg:col-span-2 space-y-6">
              {/* GROUP TITLE */}

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <p className="text-sm text-cyan-400">
                  Active Expense Group
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {groupName}
                </h2>

                <p className="mt-2 text-slate-400">
                  {members.join(" • ")}
                </p>
              </div>

              {/* EXPENSES */}

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">
                    Trip Expenses
                  </h2>

                  <button
                    onClick={() => setShowAddExpense(true)}
                    className="flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                  >
                    <Plus size={16} />
                    Add Expense
                  </button>
                </div>

                {expenses.length === 0 ? (
                  <div className="py-14 text-center text-slate-500">
                    No expenses added yet.
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {expenses.map((expense) => (
                      <div
                        key={expense.id}
                        className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/40 p-4"
                      >
                        <div>
                          <h3 className="font-semibold">
                            {expense.title}
                          </h3>

                          <p className="mt-1 text-sm text-slate-400">
                            Paid by {expense.paidBy}
                          </p>
                        </div>

                        <p className="text-lg font-bold text-cyan-400">
                          ₹
                          {expense.amount.toLocaleString(
                            "en-IN"
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT */}

            <div className="space-y-6">
              {/* BALANCES */}

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <h2 className="text-xl font-bold">
                  Member Balances
                </h2>

                <div className="mt-5 space-y-3">
                  {members.map((member) => {
                    const balance =
                      balances[member] ?? 0;

                    const positive =
                      balance >= 0;

                    return (
                      <div
                        key={member}
                        className="flex items-center justify-between"
                      >
                        <span className="text-slate-300">
                          {member}
                        </span>

                        <span
                          className={
                            positive
                              ? "font-semibold text-emerald-400"
                              : "font-semibold text-red-400"
                          }
                        >
                          {positive ? "+" : "-"}₹
                          {Math.abs(balance).toFixed(
                            0
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SETTLEMENTS */}

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <h2 className="text-xl font-bold">
                  Settlements
                </h2>

                {settlements.length === 0 ? (
                  <p className="mt-4 text-sm leading-6 text-slate-500">
                    Add expenses to calculate who owes
                    whom.
                  </p>
                ) : (
                  <div className="mt-5 space-y-4">
                    {settlements.map(
                      (settlement, index) => (
                        <div
                          key={index}
                          className="rounded-xl border border-slate-800 bg-slate-950/40 p-4"
                        >
                          <p className="text-sm text-slate-300">
                            <span className="font-semibold text-white">
                              {settlement.from}
                            </span>{" "}
                            pays{" "}
                            <span className="font-semibold text-white">
                              {settlement.to}
                            </span>
                          </p>

                          <p className="mt-2 font-bold text-cyan-400">
                            ₹
                            {settlement.amount.toFixed(
                              0
                            )}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* ========================================================
          CREATE GROUP MODAL
      ======================================================== */}

      {showCreateGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-[#0b1323] p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-400">
                  New Trip
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Create Expense Group
                </h2>
              </div>

              <button
                onClick={() =>
                  setShowCreateGroup(false)
                }
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* GROUP NAME */}

            <div className="mt-6">
              <label className="text-sm text-slate-400">
                Group name
              </label>

              <input
                value={groupName}
                onChange={(event) =>
                  setGroupName(event.target.value)
                }
                placeholder="Example: Goa Trip 2026"
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition focus:border-cyan-400"
              />
            </div>

            {/* ADD MEMBER */}

            <div className="mt-6">
              <label className="text-sm text-slate-400">
                Add travellers
              </label>

              <div className="mt-2 flex gap-2">
                <input
                  value={memberInput}
                  onChange={(event) =>
                    setMemberInput(
                      event.target.value
                    )
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      addMember();
                    }
                  }}
                  placeholder="Enter name"
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
                />

                <button
                  onClick={addMember}
                  className="rounded-xl bg-slate-800 px-4 hover:bg-slate-700"
                >
                  <Plus size={20} />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {members.map((member) => (
                  <div
                    key={member}
                    className="flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-2 text-sm text-cyan-300"
                  >
                    {member}

                    <button
                      onClick={() =>
                        removeMember(member)
                      }
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={createGroup}
              className="mt-7 w-full rounded-xl bg-cyan-500 py-3 font-bold text-slate-950 transition hover:bg-cyan-400"
            >
              Create Group
            </button>
          </div>
        </div>
      )}

      {/* ========================================================
          ADD EXPENSE MODAL
      ======================================================== */}

      {showAddExpense && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-[#0b1323] p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-400">
                  New Expense
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Add Trip Expense
                </h2>
              </div>

              <button
                onClick={() =>
                  setShowAddExpense(false)
                }
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* TITLE */}

            <div className="mt-6">
              <label className="text-sm text-slate-400">
                Expense title
              </label>

              <input
                value={expenseTitle}
                onChange={(event) =>
                  setExpenseTitle(
                    event.target.value
                  )
                }
                placeholder="Hotel, dinner, taxi..."
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            {/* AMOUNT */}

            <div className="mt-5">
              <label className="text-sm text-slate-400">
                Amount
              </label>

              <input
                type="number"
                value={expenseAmount}
                onChange={(event) =>
                  setExpenseAmount(
                    event.target.value
                  )
                }
                placeholder="₹ 0"
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            {/* PAID BY */}

            <div className="mt-5">
              <label className="text-sm text-slate-400">
                Paid by
              </label>

              <select
                value={paidBy}
                onChange={(event) =>
                  setPaidBy(event.target.value)
                }
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
              >
                {members.map((member) => (
                  <option
                    key={member}
                    value={member}
                  >
                    {member}
                  </option>
                ))}
              </select>
            </div>

            <p className="mt-5 text-sm text-slate-500">
              This expense will be split equally
              between all {members.length} members.
            </p>

            <button
              onClick={addExpense}
              className="mt-7 w-full rounded-xl bg-cyan-500 py-3 font-bold text-slate-950 transition hover:bg-cyan-400"
            >
              Add Expense
            </button>
          </div>
        </div>
      )}
    </main>
  );
}