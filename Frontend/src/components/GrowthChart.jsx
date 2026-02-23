import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Card, SectionLabel } from "./ui";

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-xs shadow-2xl">
      <p className="text-zinc-400 mb-2 font-semibold">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="font-bold mb-1" style={{ color: p.color }}>
          {p.name}:{" "}
          {p.name === "Revenue ($)"
            ? `$${p.value.toLocaleString()}`
            : p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// ─── GrowthChart Component ────────────────────────────────────────────────────
export default function GrowthChart({ data }) {
  return (
    <Card className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <SectionLabel>Growth Projection</SectionLabel>
          <p className="text-zinc-300 text-sm font-semibold -mt-1">12-Month Forecast</p>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-amber-400">
            <span className="w-3 h-0.5 bg-amber-400 rounded inline-block" />
            Revenue
          </span>
          <span className="flex items-center gap-1.5 text-blue-400">
            <span className="w-3 h-0.5 bg-blue-400 rounded inline-block" />
            Users
          </span>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 5 }}>
          <defs>
            <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}   />
            </linearGradient>
            <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}   />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="month"
            stroke="transparent"
            tick={{ fill: "#52525b", fontSize: 11 }}
          />
          <YAxis
            stroke="transparent"
            tick={{ fill: "#52525b", fontSize: 11 }}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="revenue"
            name="Revenue ($)"
            stroke="#f59e0b"
            strokeWidth={2.5}
            fill="url(#revGradient)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="users"
            name="Users"
            stroke="#3b82f6"
            strokeWidth={2.5}
            fill="url(#userGradient)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
