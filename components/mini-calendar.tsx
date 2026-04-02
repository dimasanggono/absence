"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

interface AbsenceDay {
  date: number
  type: "vacation" | "sick" | "personal" | "holiday"
}

export function MiniCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  
  const absenceDays: AbsenceDay[] = [
    { date: 5, type: "vacation" },
    { date: 6, type: "vacation" },
    { date: 7, type: "vacation" },
    { date: 15, type: "holiday" },
    { date: 22, type: "sick" },
  ]

  const typeColors = {
    vacation: "bg-primary",
    sick: "bg-destructive",
    personal: "bg-accent",
    holiday: "bg-chart-3"
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    return { firstDay, daysInMonth }
  }

  const { firstDay, daysInMonth } = getDaysInMonth(currentDate)
  const today = new Date().getDate()
  const isCurrentMonth = currentDate.getMonth() === new Date().getMonth() && 
                          currentDate.getFullYear() === new Date().getFullYear()

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">{monthYear}</h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={prevMonth}
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <button 
            onClick={nextMonth}
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Days Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground py-1">
            {day.charAt(0)}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const absence = absenceDays.find(a => a.date === day)
          const isToday = isCurrentMonth && day === today

          return (
            <div
              key={day}
              className={`aspect-square flex items-center justify-center text-xs rounded-lg relative
                ${isToday ? 'bg-primary text-primary-foreground font-bold' : 'text-foreground'}
                ${absence && !isToday ? 'font-medium' : ''}
              `}
            >
              {day}
              {absence && !isToday && (
                <div className={`absolute bottom-1 w-1 h-1 rounded-full ${typeColors[absence.type]}`} />
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-border">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-xs text-muted-foreground">Vacation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-destructive" />
          <span className="text-xs text-muted-foreground">Sick</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-chart-3" />
          <span className="text-xs text-muted-foreground">Holiday</span>
        </div>
      </div>
    </div>
  )
}
