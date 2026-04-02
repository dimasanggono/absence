"use client"

import { CalendarDays, Clock } from "lucide-react"

interface RequestCardProps {
  type: string
  startDate: string
  endDate: string
  days: number
  status: "pending" | "approved" | "rejected"
}

export function RequestCard({ type, startDate, endDate, days, status }: RequestCardProps) {
  const statusStyles = {
    pending: "bg-amber-100 text-amber-700",
    approved: "bg-emerald-100 text-emerald-700",
    rejected: "bg-red-100 text-red-700"
  }

  const statusLabels = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected"
  }

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-foreground">{type}</h3>
          <div className="flex items-center gap-1 mt-1 text-muted-foreground">
            <CalendarDays className="w-3.5 h-3.5" />
            <span className="text-xs">{startDate} - {endDate}</span>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
          {statusLabels[status]}
        </span>
      </div>
      
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <Clock className="w-3.5 h-3.5" />
        <span>{days} day{days > 1 ? 's' : ''}</span>
      </div>
    </div>
  )
}
