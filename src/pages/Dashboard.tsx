import { motion } from "framer-motion";

import KpiCard from "../cards/KpiCard";
import RevenueChart from "../charts/RevenueChart";
import SalesPieChart from "../charts/SalesPieChart";
import RecentTransactions from "../components/RecentTransactions";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-white">
        PulseView Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KpiCard
          title="Revenue"
          value="$245,320"
          growth="+12.4%"
        />

        <KpiCard
          title="Orders"
          value="18,542"
          growth="+8.1%"
        />

        <KpiCard
          title="Users"
          value="9,420"
          growth="+5.6%"
        />

        <KpiCard
          title="Profit"
          value="$62,870"
          growth="+14.9%"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <RevenueChart />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <SalesPieChart />
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.2 }}
      >
        <RecentTransactions />
      </motion.div>
    </div>
  );
}