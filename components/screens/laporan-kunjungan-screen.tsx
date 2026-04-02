"use client"

import { useState } from "react"
import { 
  ChevronLeft, 
  ChevronRight,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  Navigation,
  Building2,
  Calendar,
  Filter
} from "lucide-react"
import { Card } from "@/components/ui/card"

interface LaporanKunjunganScreenProps {
  onBack: () => void
}

const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"]

const visitData = [
  {
    id: 1,
    date: "Senin, 11 Mar 2024",
    visits: [
      {
        client: "PT. Maju Bersama",
        address: "Jl. Sudirman No. 45, Jakarta",
        checkIn: "09:15",
        checkOut: "10:30",
        status: "completed",
        distance: "12.5 KM"
      },
      {
        client: "CV. Teknologi Digital",
        address: "Jl. Gatot Subroto No. 12, Jakarta",
        checkIn: "11:00",
        checkOut: "12:15",
        status: "completed",
        distance: "8.2 KM"
      }
    ]
  },
  {
    id: 2,
    date: "Jumat, 8 Mar 2024",
    visits: [
      {
        client: "PT. Sentosa Abadi",
        address: "Jl. HR Rasuna Said, Jakarta",
        checkIn: "10:00",
        checkOut: "11:45",
        status: "completed",
        distance: "15.0 KM"
      },
      {
        client: "Toko Sejahtera",
        address: "Jl. Casablanca No. 88, Jakarta",
        checkIn: "14:00",
        checkOut: "-",
        status: "cancelled",
        distance: "-"
      }
    ]
  },
  {
    id: 3,
    date: "Kamis, 7 Mar 2024",
    visits: [
      {
        client: "Bank Central",
        address: "Jl. MH Thamrin No. 1, Jakarta",
        checkIn: "09:00",
        checkOut: "10:30",
        status: "completed",
        distance: "20.0 KM"
      }
    ]
  }
]

export function LaporanKunjunganScreen({ onBack }: LaporanKunjunganScreenProps) {
  const [currentMonth, setCurrentMonth] = useState(2) // March
  const [currentYear] = useState(2024)

  const prevMonth = () => setCurrentMonth(m => m > 0 ? m - 1 : 11)
  const nextMonth = () => setCurrentMonth(m => m < 11 ? m + 1 : 0)

  const totalVisits = visitData.reduce((acc, day) => acc + day.visits.length, 0)
  const completedVisits = visitData.reduce((acc, day) => 
    acc + day.visits.filter(v => v.status === "completed").length, 0
  )

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 px-4 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">Laporan Kunjungan</h1>
            <p className="text-xs text-white/70">Riwayat kunjungan klien</p>
          </div>
          <button className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Filter className="h-4 w-4 text-white" />
          </button>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between bg-white/10 rounded-2xl p-3">
          <button onClick={prevMonth} className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <ChevronLeft className="h-4 w-4 text-white" />
          </button>
          <div className="text-center">
            <p className="text-white font-semibold">{months[currentMonth]} {currentYear}</p>
          </div>
          <button onClick={nextMonth} className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <ChevronRight className="h-4 w-4 text-white" />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 -mt-4">
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 border-0 shadow-lg bg-card text-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-2">
              <MapPin className="h-5 w-5 text-emerald-600" />
            </div>
            <p className="text-lg font-bold text-foreground">{totalVisits}</p>
            <p className="text-[10px] text-muted-foreground">Total Visit</p>
          </Card>
          <Card className="p-3 border-0 shadow-lg bg-card text-center">
            <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="h-5 w-5 text-sky-600" />
            </div>
            <p className="text-lg font-bold text-foreground">{completedVisits}</p>
            <p className="text-[10px] text-muted-foreground">Selesai</p>
          </Card>
          <Card className="p-3 border-0 shadow-lg bg-card text-center">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center mx-auto mb-2">
              <Navigation className="h-5 w-5 text-amber-600" />
            </div>
            <p className="text-lg font-bold text-foreground">55.7</p>
            <p className="text-[10px] text-muted-foreground">Total KM</p>
          </Card>
        </div>
      </div>

      {/* Visit History */}
      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-6">
        <h2 className="text-sm font-semibold text-foreground mb-3">Riwayat Kunjungan</h2>
        
        <div className="space-y-4">
          {visitData.map((day) => (
            <div key={day.id}>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                <p className="text-xs font-medium text-muted-foreground">{day.date}</p>
              </div>
              <div className="space-y-2">
                {day.visits.map((visit, index) => (
                  <Card 
                    key={index}
                    className="p-3 border-0 bg-card hover:shadow-md transition-all"
                  >
                    <div className="flex gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        visit.status === "completed" ? "bg-emerald-100" : "bg-rose-100"
                      }`}>
                        <Building2 className={`h-5 w-5 ${
                          visit.status === "completed" ? "text-emerald-600" : "text-rose-600"
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">{visit.client}</p>
                            <p className="text-xs text-muted-foreground truncate mt-0.5">{visit.address}</p>
                          </div>
                          {visit.status === "completed" ? (
                            <span className="flex-shrink-0 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-medium">
                              Selesai
                            </span>
                          ) : (
                            <span className="flex-shrink-0 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-medium">
                              Batal
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {visit.checkIn} - {visit.checkOut}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Navigation className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{visit.distance}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
