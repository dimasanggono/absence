"use client"

import { 
  ChevronLeft, 
  FileBarChart, 
  MapPin, 
  Clock, 
  TrendingUp,
  Calendar,
  ChevronRight,
  FileText,
  Car
} from "lucide-react"
import { Card } from "@/components/ui/card"

interface LaporanScreenProps {
  onBack: () => void
  onOpenKehadiran: () => void
  onOpenKunjungan: () => void
}

const reportTypes = [
  {
    id: "kehadiran",
    title: "Laporan Kehadiran",
    description: "Riwayat absensi dan jam kerja",
    icon: Clock,
    color: "sky",
    stats: { label: "Bulan ini", value: "22 Hari" }
  },
  {
    id: "kunjungan",
    title: "Laporan Kunjungan",
    description: "Riwayat kunjungan & lokasi",
    icon: MapPin,
    color: "emerald",
    stats: { label: "Bulan ini", value: "15 Visit" }
  },
  {
    id: "lembur",
    title: "Laporan Lembur",
    description: "Riwayat jam lembur",
    icon: TrendingUp,
    color: "violet",
    stats: { label: "Bulan ini", value: "12 Jam" }
  },
  {
    id: "odometer",
    title: "Laporan Odometer",
    description: "Riwayat perjalanan kendaraan",
    icon: Car,
    color: "amber",
    stats: { label: "Bulan ini", value: "450 KM" }
  }
]

const recentReports = [
  { title: "Laporan Kehadiran Maret", date: "01 Mar - 31 Mar 2024", type: "kehadiran" },
  { title: "Laporan Kunjungan Maret", date: "01 Mar - 31 Mar 2024", type: "kunjungan" },
  { title: "Laporan Kehadiran Februari", date: "01 Feb - 29 Feb 2024", type: "kehadiran" },
]

export function LaporanScreen({ onBack, onOpenKehadiran, onOpenKunjungan }: LaporanScreenProps) {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; iconBg: string; text: string; accent: string }> = {
      sky: { bg: "bg-sky-50", iconBg: "bg-sky-500", text: "text-sky-700", accent: "text-sky-600" },
      emerald: { bg: "bg-emerald-50", iconBg: "bg-emerald-500", text: "text-emerald-700", accent: "text-emerald-600" },
      violet: { bg: "bg-violet-50", iconBg: "bg-violet-500", text: "text-violet-700", accent: "text-violet-600" },
      amber: { bg: "bg-amber-50", iconBg: "bg-amber-500", text: "text-amber-700", accent: "text-amber-600" },
    }
    return colors[color] || colors.sky
  }

  const handleReportClick = (id: string) => {
    if (id === "kehadiran") onOpenKehadiran()
    if (id === "kunjungan") onOpenKunjungan()
  }

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card px-4 pt-12 pb-5 border-b border-border">
        <div className="flex items-center gap-3 mb-1">
          <button 
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-foreground">Laporan</h1>
            <p className="text-xs text-muted-foreground">Pilih jenis laporan</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-6">
        {/* Quick Stats */}
        <div className="px-4 py-4">
          <Card className="p-4 border-0 bg-gradient-to-br from-primary to-primary/80">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-primary-foreground/70">Total Laporan</p>
                <p className="text-2xl font-bold text-primary-foreground">24</p>
                <p className="text-xs text-primary-foreground/70 mt-1">Laporan tersedia</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                <FileBarChart className="h-7 w-7 text-primary-foreground" />
              </div>
            </div>
          </Card>
        </div>

        {/* Report Types */}
        <div className="px-4">
          <h2 className="text-sm font-semibold text-foreground mb-3">Jenis Laporan</h2>
          <div className="space-y-3">
            {reportTypes.map((report) => {
              const colors = getColorClasses(report.color)
              const Icon = report.icon
              return (
                <Card 
                  key={report.id}
                  onClick={() => handleReportClick(report.id)}
                  className={`p-4 border-0 ${colors.bg} hover:shadow-md transition-all cursor-pointer active:scale-[0.98]`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl ${colors.iconBg} flex items-center justify-center shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold ${colors.text}`}>{report.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{report.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{report.stats.label}</p>
                      <p className={`text-sm font-bold ${colors.accent}`}>{report.stats.value}</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="px-4 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground">Laporan Terakhir</h2>
            <button className="text-xs text-primary font-medium">Lihat Semua</button>
          </div>
          <div className="space-y-2">
            {recentReports.map((report, index) => (
              <Card 
                key={index}
                className="p-3 border-0 bg-card hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{report.title}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{report.date}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
