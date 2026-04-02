"use client"

import { MiniCalendar } from "@/components/mini-calendar"
import { RequestCard } from "@/components/request-card"

export function CalendarScreen() {
  return (
    <div className="h-full bg-background overflow-y-auto pb-24">
      {/* Header */}
      <div className="pt-12 px-5 pb-4">
        <h1 className="text-2xl font-bold text-foreground">Calendar</h1>
        <p className="text-sm text-muted-foreground mt-1">View your absence schedule</p>
      </div>

      {/* Calendar */}
      <div className="px-5 mb-6">
        <MiniCalendar />
      </div>

      {/* Upcoming Absences */}
      <div className="px-5">
        <h2 className="font-semibold text-foreground mb-3">Upcoming Absences</h2>
        <div className="space-y-3">
          <RequestCard 
            type="Vacation Leave"
            startDate="Mar 5"
            endDate="Mar 7"
            days={3}
            status="approved"
          />
          <RequestCard 
            type="Public Holiday"
            startDate="Mar 15"
            endDate="Mar 15"
            days={1}
            status="approved"
          />
          <RequestCard 
            type="Personal Leave"
            startDate="Mar 18"
            endDate="Mar 18"
            days={1}
            status="pending"
          />
        </div>
      </div>
    </div>
  )
}
