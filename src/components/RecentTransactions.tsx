const transactions = [
  {
    id: "#1001",
    customer: "John Doe",
    amount: "$1,250",
    status: "Completed",
  },
  {
    id: "#1002",
    customer: "Sarah Smith",
    amount: "$860",
    status: "Pending",
  },
  {
    id: "#1003",
    customer: "Michael Lee",
    amount: "$2,430",
    status: "Completed",
  },
  {
    id: "#1004",
    customer: "Emily Davis",
    amount: "$530",
    status: "Cancelled",
  },
];

export default function RecentTransactions() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <h2 className="text-2xl font-bold text-white mb-5">
        Recent Transactions
      </h2>

      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700">
            <th className="pb-3">Order ID</th>
            <th className="pb-3">Customer</th>
            <th className="pb-3">Amount</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item) => (
            <tr
              key={item.id}
              className="border-b border-slate-800 hover:bg-slate-800 transition"
            >
              <td className="py-4 text-white">{item.id}</td>
              <td className="py-4 text-slate-300">{item.customer}</td>
              <td className="py-4 text-white">{item.amount}</td>

              <td className="py-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    item.status === "Completed"
                      ? "bg-green-500/20 text-green-400"
                      : item.status === "Pending"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}