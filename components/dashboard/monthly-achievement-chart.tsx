"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

// Monochrome blue palette
const COLORS = {
  primary: "#1e40af",    // Navy blue (dark)
  secondary: "#3b82f6",  // Blue
  tertiary: "#60a5fa",   // Sky blue
  light: "#93c5fd",      // Light blue
  muted: "#e2e8f0",      // Light gray for unfilled
}

interface MonthlyAchievementChartProps {
  percentage: number
}

export function MonthlyAchievementChart({ percentage }: MonthlyAchievementChartProps) {
  const data = [
    { name: "달성", value: percentage },
    { name: "미달성", value: 100 - percentage },
  ]

  return (
    <div className="relative h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={100}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={COLORS.primary} />
            <Cell fill={COLORS.muted} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-foreground">{percentage}%</span>
        <span className="text-sm text-muted-foreground">달성률</span>
      </div>
    </div>
  )
}
