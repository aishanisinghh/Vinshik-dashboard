import { TrendingUp, TrendingDown } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar } from "recharts";

export default function Card({ title, value, delta, trend = "up", data = [] }) {
  const isUp = trend === "up";
  return (
    <div className="card">
      <div className="flex justify-between items-start">
        <p className="text-gray-500 font-bold text-sm">{title}</p>
        <div className={`flex gap-1 text-sm ${isUp ? "text-green-600" : "text-red-600"}`}>
          {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{delta}</span>
        </div>
      </div>
      <div className="flex justify-between items-end">
        <h3 className="text-2xl font-semibold">{value}</h3>
        <div className="h-10 w-20">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <Bar dataKey="v" fill="#8884d8" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
