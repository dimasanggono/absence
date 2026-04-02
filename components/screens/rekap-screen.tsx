"use client"

import { ChevronLeft, ChevronRight, Clock, MapPin, CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const attendanceData = [
  { date: "Sen, 9 Des", checkIn: "08:15", checkOut: "17:30", status: "hadir", location: "Kantor Pusat" },
  { date: "Sel, 10 Des", checkIn: "08:05", checkOut: "17:45", status: "hadir", location: "Kantor Pusat" },
  { date: "Rab, 11 Des", checkIn: "08:30", checkOut: "17:15", status: "terlambat", location: "Kantor Pusat" },
  { date: "Kam, 12 Des", checkIn: "-", checkOut: "-", status: "izin", location: "-" },
  { date: "Jum, 13 Des", checkIn: "-", checkOut: "-", status: "pending", location: "Kantor Pusat" },
]

const statusConfig = {
  hadir: { label: "Hadir", color: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
  terlambat: { label: "Terlambat", color: "bg-amber-100 text-amber-700", icon: AlertCircle },
  izin: { label: "Izin", color: "bg-sky-100 text-sky-700", icon: Clock },
  pending: { label: "Pending", color: "bg-slate-100 text-slate-600", icon: Clock },
  alpha: { label: "Alpha", color: "bg-red-100 text-red-700", icon: XCircle },
}

export function RekapScreen() {
  const [currentMonth] = useState("Desember 2024")

  return (
    <div className="flex flex-col h-full pb-24 bg-background">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border/50">
        <h1 className="text-lg font-semibold text-foreground text-center">Rekap Absensi</h1>
      </div>

      {/* Month Selector */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between bg-muted/50 rounded-xl p-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium text-foreground">{currentMonth}</span>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-4 gap-2">
          <Card className="p-3 border-0 bg-emerald-50 text-center">
            <p className="text-lg font-bold text-emerald-700">18</p>
            <p className="text-[10px] text-emerald-600">Hadir</p>
          </Card>
          <Card className="p-3 border-0 bg-amber-50 text-center">
            <p className="text-lg font-bold text-amber-700">2</p>
            <p className="text-[10px] text-amber-600">Terlambat</p>
          </Card>
          <Card className="p-3 border-0 bg-sky-50 text-center">
            <p className="text-lg font-bold text-sky-700">1</p>
            <p className="text-[10px] text-sky-600">Izin</p>
          </Card>
          <Card className="p-3 border-0 bg-red-50 text-center">
            <p className="text-lg font-bold text-red-700">0</p>
            <p className="text-[10px] text-red-600">Alpha</p>
          </Card>
        </div>
      </div>

      {/* Attendance List */}
      <div className="flex-1 px-4 overflow-y-auto">
        <h2 className="text-sm font-semibold text-foreground mb-3">Riwayat Absensi</h2>
        <div className="flex flex-col gap-2">
          {attendanceData.map((item, index) => {
            const status = statusConfig[item.status as keyof typeof statusConfig]
            const StatusIcon = status.icon
            return (
              <Card key={index} className="p-3 border-0 shadow-sm bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{item.date}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{item.checkIn} - {item.checkOut}</span>
                      </div>
                      {item.location !== "-" && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{item.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${status.color}`}>
                    <StatusIcon className="h-3 w-3" />
                    {status.label}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
