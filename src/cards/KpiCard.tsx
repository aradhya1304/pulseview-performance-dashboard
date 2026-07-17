import {
  ArrowUpRight,
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
} from "lucide-react";

type Props = {
  title: string;
  value: string;
  growth: string;
};

export default function KpiCard({ title, value, growth }: Props) {
  const getIcon = () => {
    switch (title) {
      case "Revenue":
        return <DollarSign size={24} className="text-purple-400" />;
      case "Orders":
        return <ShoppingCart size={24} className="text-blue-400" />;
      case "Users":
        return <Users size={24} className="text-green-400" />;
      case "Profit":
        return <TrendingUp size={24} className="text-yellow-400" />;
      default:
        return <DollarSign size={24} className="text-purple-400" />;
    }
  };

  return (
    <div className="rounded-2xl bg-slate-900 p-6 shadow-lg border border-slate-800 hover:border-purple-500 transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm">{title}</p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            {value}
          </h2>
        </div>

        <div className="h-12 w-12 rounded-xl bg-slate-800 flex items-center justify-center">
          {getIcon()}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-green-400 font-medium">
        <ArrowUpRight size={18} />
        <span>{growth}</span>
      </div>
    </div>
  );
}