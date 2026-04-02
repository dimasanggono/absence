"use client"

import { useState } from "react"
import { X, Calendar, ChevronDown, Clock, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NewRequestScreenProps {
  onClose: () => void
}

export function NewRequestScreen({ onClose }: NewRequestScreenProps) {
  const [leaveType, setLeaveType] = useState("vacation")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const leaveTypes = [
    { id: "vacation", label: "Vacation Leave", balance: "12 days left" },
    { id: "sick", label: "Sick Leave", balance: "8 days left" },
    { id: "personal", label: "Personal Leave", balance: "3 days left" },
    { id: "unpaid", label: "Unpaid Leave", balance: "Unlimited" },
  ]

  return (
    <div className="h-full bg-background overflow-y-auto pb-24">
      {/* Header */}
      <div className="pt-12 px-5 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">New Request</h1>
            <p className="text-sm text-muted-foreground mt-1">Submit a leave request</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 rounded-xl bg-card border border-border"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="px-5 space-y-5">
        {/* Leave Type Selection */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Leave Type</label>
          <div className="space-y-2">
            {leaveTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setLeaveType(type.id)}
                className={`w-full p-4 rounded-xl border text-left transition-all ${
                  leaveType === type.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{type.label}</span>
                  <span className="text-xs text-muted-foreground">{type.balance}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Date Selection */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Start Date</label>
            <div className="relative">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-4 rounded-xl border border-border bg-card text-foreground text-sm appearance-none"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">End Date</label>
            <div className="relative">
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full p-4 rounded-xl border border-border bg-card text-foreground text-sm appearance-none"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Duration Info */}
        <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <p className="text-sm font-medium text-foreground">Duration</p>
            <p className="text-xs text-muted-foreground">Select dates to calculate</p>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Notes (Optional)</label>
          <div className="relative">
            <textarea
              placeholder="Add any additional notes..."
              rows={3}
              className="w-full p-4 rounded-xl border border-border bg-card text-foreground text-sm resize-none placeholder:text-muted-foreground"
            />
            <FileText className="absolute right-3 top-4 w-5 h-5 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Submit Button */}
        <Button className="w-full h-14 rounded-xl text-base font-semibold">
          Submit Request
        </Button>
      </div>
    </div>
  )
}
