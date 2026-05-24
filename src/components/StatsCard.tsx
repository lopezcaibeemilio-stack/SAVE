import { memo } from "react";
import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  value: string;
  color: string;
  bg: string;
}

const StatsCard = memo(function StatsCard({ icon: Icon, label, value, color, bg }: Props) {
  return (
    <div className={`${bg} rounded-xl p-4 border border-white/5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-[#00B4D8]/20`}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">{label}</p>
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
});

export default StatsCard;
