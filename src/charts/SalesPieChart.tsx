import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Asia", value: 35 },
  { name: "Europe", value: 25 },
  { name: "America", value: 20 },
  { name: "Others", value: 20 },
];

const COLORS = [
  "#8b5cf6",
  "#06b6d4",
  "#22c55e",
  "#f97316",
];

export default function SalesPieChart() {
  return (
    <div className="rounded-2xl bg-slate-900 p-6">
      <h2 className="mb-4 text-xl font-semibold text-white">
        Sales by Region
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}