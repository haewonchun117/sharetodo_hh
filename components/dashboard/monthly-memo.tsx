"use client"

import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function MonthlyMemo() {
  const [memo, setMemo] = useState("")
  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)
  }

  return (
    <div className="flex flex-col gap-4">
      <Textarea
        placeholder="이번 달의 성과와 반성, 다음 달 목표 등을 기록해보세요..."
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
        className="min-h-32 resize-none"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {memo.length}/500자
        </span>
        <Button onClick={handleSave}>
          {isSaved ? "저장됨" : "저장하기"}
        </Button>
      </div>
    </div>
  )
}
