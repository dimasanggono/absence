"use client"

import { ChevronLeft, Calendar, Clock, TrendingUp, Download, Filter, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface LaporanKehadiranScreenProps {
  onBack: () => void
}

const monthlyStats = {
  totalDays: 22,
  present: 20,
  late: 1,
  absent: 1,
  leave: 0,
  averageCheckIn: "08:12",
  averageCheckOut: "17:35",
  totalHours: 176,
}

const weeklyData = [
  { day: "Sen", hours: 8.5, status: "full" },
  { day: "Sel", hours: 8.2, status: "full" },
  { day: "Rab", hours: 7.5, status: "late" },
  { day: "Kam", hours: 8.0, status: "full" },
  { day: "Jum", hours: 8.3, status: "full" },
]

const attendanceHistory = [
  { date: "11 Mar 2024", day: "Senin", checkIn: "08:05", checkOut: "17:30", status: "Hadir", hours: "8j 25m" },
  { date: "10 Mar 2024", day: "Minggu", checkIn: "-", checkOut: "-", status: "Libur", hours: "-" },
  { date: "9 Mar 2024", day: "Sabtu", checkIn: "-", checkOut: "-", status: "Libur", hours: "-" },
  { date: "8 Mar 2024", day: "Jumat", checkIn: "08:10", checkOut: "17:45", status: "Hadir", hours: "8j 35m" },
  { date: "7 Mar 2024", day: "Kamis", checkIn: "08:45", checkOut: "17:30", status: "Terlambat", hours: "7j 45m" },
  { date: "6 Mar 2024", day: "Rabu", checkIn: "08:00", checkOut: "17:30", status: "Hadir", hours: "8j 30m" },
  { date: "5 Mar 2024", day: "Selasa", checkIn: "-", checkOut: "-", status: "Izin", hours: "-" },
  { date: "4 Mar 2024", day: "Senin", checkIn: "08:02", checkOut: "17:25", status: "Hadir", hours: "8j 23m" },
]

export function LaporanKehadiranScreen({ onBack }: LaporanKehadiranScreenProps) {
  const [selectedMonth, setSelectedMonth] = useState("Maret 2024")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Hadir":
        return "bg-emerald-50 text-emerald-700"
      case "Terlambat":
        return "bg-amber-50 text-amber-700"
      case "Izin":
        return "bg-sky-50 text-sky-700"
      case "Alpha":
        return "bg-rose-50 text-rose-700"
      case "Libur":
        return "bg-secondary text-muted-foreground"
      default:
        return "bg-secondary text-muted-foreground"
    }
  }

  const getBarColor = (status: string) => {
    switch (status) {
      case "full":
        return "bg-primary"
      case "late":
        return "bg-amber-400"
      default:
        return "bg-secondary"
    }
  }

  const presentPercentage = Math.round((monthlyStats.present / monthlyStats.totalDays) * 100)

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-4 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">Laporan Kehadiran</h1>
            <p className="text-sm text-primary-foreground/70">Rekap dan riwayat kehadiran</p>
          </div>
        </div>

        {/* Month Selector */}
        <div className="flex items-center justify-between bg-white/10 rounded-xl p-3">
          <button className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">{selectedMonth}</span>
          </div>
          <button className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-5 pb-8 space-y-5">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 border-0 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{presentPercentage}%</p>
                <p className="text-xs text-muted-foreground">Kehadiran</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 border-0 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-sky-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{monthlyStats.totalHours}j</p>
                <p className="text-xs text-muted-foreground">Total Jam</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Grid */}
        <Card className="p-4 border-0 shadow-sm">
          <h3 className="font-semibold text-foreground mb-4">Ringkasan Bulan Ini</h3>
          <div className="grid grid-cols-4 gap-3">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-2">
                <span className="text-lg font-bold text-emerald-600">{monthlyStats.present}</span>
              </div>
              <p className="text-xs text-muted-foreground">Hadir</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-2">
                <span className="text-lg font-bold text-amber-600">{monthlyStats.late}</span>
              </div>
              <p className="text-xs text-muted-foreground">Terlambat</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-sky-100 flex items-center justify-center mb-2">
                <span className="text-lg font-bold text-sky-600">{monthlyStats.leave}</span>
              </div>
              <p className="text-xs text-muted-foreground">Izin/Cuti</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-rose-100 flex items-center justify-center mb-2">
                <span className="text-lg font-bold text-rose-600">{monthlyStats.absent}</span>
              </div>
              <p className="text-xs text-muted-foreground">Alpha</p>
            </div>
          </div>
        </Card>

        {/* Weekly Chart */}
        <Card className="p-4 border-0 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Jam Kerja Minggu Ini</h3>
            <span className="text-xs text-muted-foreground">Target: 8j/hari</span>
          </div>
          <div className="flex items-end justify-between gap-2 h-32">
            {weeklyData.map((item) => (
              <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full flex justify-center">
                  <div
                    className={`w-8 rounded-t-lg ${getBarColor(item.status)} transition-all`}
                    style={{ height: `${(item.hours / 10) * 100}px` }}
                  />
                </div>
                <span className="text-xs font-medium text-muted-foreground">{item.day}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Average Times */}
        <Card className="p-4 border-0 shadow-sm">
          <h3 className="font-semibold text-foreground mb-4">Rata-rata Waktu</h3>
          <div className="flex gap-4">
            <div className="flex-1 bg-emerald-50 rounded-xl p-4">
              <p className="text-xs text-emerald-600 mb-1">Masuk</p>
              <p className="text-xl font-bold text-emerald-700">{monthlyStats.averageCheckIn}</p>
            </div>
            <div className="flex-1 bg-rose-50 rounded-xl p-4">
              <p className="text-xs text-rose-600 mb-1">Pulang</p>
              <p className="text-xl font-bold text-rose-700">{monthlyStats.averageCheckOut}</p>
            </div>
          </div>
        </Card>

        {/* Attendance History */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground">Riwayat Kehadiran</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 text-xs gap-1">
                <Filter className="w-3 h-3" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="h-8 text-xs gap-1">
                <Download className="w-3 h-3" />
                Export
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            {attendanceHistory.map((item, index) => (
              <Card key={index} className="p-4 border-0 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-foreground">{item.date}</p>
                      <span className="text-xs text-muted-foreground">{item.day}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Masuk: {item.checkIn}</span>
                      <span>Pulang: {item.checkOut}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                    {item.hours !== "-" && (
                      <p className="text-xs text-muted-foreground mt-1">{item.hours}</p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
