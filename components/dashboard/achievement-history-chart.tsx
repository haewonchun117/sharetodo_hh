"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts"

// Monochrome blue palette
const COLORS = {
  high: "#1e40af",     // Navy blue - 80% and above
  medium: "#3b82f6",   // Blue - 50-79%
  low: "#93c5fd",      // Light blue - below 50%
}

interface AchievementHistoryChartProps {
  data: {
    month: string
    percentage: number
  }[]
}

export function AchievementHistoryChart({ data }: AchievementHistoryChartProps) {
  const getBarColor = (percentage: number) => {
    if (percentage >= 80) return COLORS.high
    if (percentage >= 50) return COLORS.medium
    return COLORS.low
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 10, left: -10, bottom: 5 }}>
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
          />
          <YAxis 
            domain={[0, 100]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            tickFormatter={(value) => `${value}%`}
          />
          <Bar 
            dataKey="percentage" 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={getBarColor(entry.percentage)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 flex items-center justify-center gap-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: COLORS.high }} />
          <span>80% 이상</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: COLORS.medium }} />
          <span>50-79%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: COLORS.low }} />
          <span>50% 미만</span>
        </div>
      </div>
    </div>
  )
}
