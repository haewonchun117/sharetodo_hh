"use client"

import { MonthlyAchievementChart } from "@/components/dashboard/monthly-achievement-chart"
import { MonthlyMemo } from "@/components/dashboard/monthly-memo"
import { AchievementHistoryChart } from "@/components/dashboard/achievement-history-chart"
import { DashboardCard } from "@/components/dashboard/dashboard-card"
import { Card, CardContent } from "@/components/ui/card"

const currentMonthPercentage = 78

const last6MonthsData = [
  { month: "12월", percentage: 65 },
  { month: "1월", percentage: 72 },
  { month: "2월", percentage: 45 },
  { month: "3월", percentage: 88 },
  { month: "4월", percentage: 82 },
  { month: "5월", percentage: 78 },
]

export default function DashboardPage() {
  const currentDate = new Date()
  const currentMonth = currentDate.toLocaleDateString("ko-KR", { month: "long" })
  const currentYear = currentDate.getFullYear()

  const avgRate = Math.round(last6MonthsData.reduce((acc, item) => acc + item.percentage, 0) / last6MonthsData.length)
  const maxRate = Math.max(...last6MonthsData.map((item) => item.percentage))
  const minRate = Math.min(...last6MonthsData.map((item) => item.percentage))
  const over80Count = last6MonthsData.filter((item) => item.percentage >= 80).length

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">목표 달성 대시보드</h1>
          <p className="mt-1 text-muted-foreground">
            {currentYear}년 {currentMonth} 기준
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <DashboardCard title="이번 달 달성 현황">
            <MonthlyAchievementChart percentage={currentMonthPercentage} />
            <div className="mt-4 grid grid-cols-2 gap-4 border-t pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-chart-1">{currentMonthPercentage}%</p>
                <p className="text-xs text-muted-foreground">현재 달성률</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{100 - currentMonthPercentage}%</p>
                <p className="text-xs text-muted-foreground">남은 목표</p>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="월간 요약 메모">
            <MonthlyMemo />
            <div className="mt-4 rounded-lg bg-muted p-3">
              <p className="text-xs text-muted-foreground">
                팁: 매월 말에 성과를 정리하고 다음 달 목표를 세워보세요.
              </p>
            </div>
          </DashboardCard>

          <DashboardCard title="최근 6개월 달성 현황" className="md:col-span-2">
            <AchievementHistoryChart data={last6MonthsData} />
            <div className="mt-6 grid grid-cols-3 gap-4 border-t pt-4 sm:grid-cols-6">
              {last6MonthsData.map((item) => (
                <div key={item.month} className="text-center">
                  <p 
                    className={`text-lg font-bold ${
                      item.percentage >= 80 
                        ? "text-chart-1" 
                        : item.percentage >= 50 
                        ? "text-chart-2" 
                        : "text-chart-4"
                    }`}
                  >
                    {item.percentage}%
                  </p>
                  <p className="text-xs text-muted-foreground">{item.month}</p>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-2xl font-bold text-foreground">{avgRate}%</p>
              <p className="text-xs text-muted-foreground">평균 달성률</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-2xl font-bold text-chart-1">{maxRate}%</p>
              <p className="text-xs text-muted-foreground">최고 달성률</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-2xl font-bold text-destructive">{minRate}%</p>
              <p className="text-xs text-muted-foreground">최저 달성률</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-2xl font-bold text-foreground">{over80Count}회</p>
              <p className="text-xs text-muted-foreground">80% 이상 달성</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
