"use client"

import { 
  Calendar, 
  Plane, 
  FileText, 
  Clock, 
  Home, 
  AlertCircle, 
  Gauge, 
  Timer,
  ChevronLeft,
  Sparkles
} from "lucide-react"

interface PengajuanScreenProps {
  onBack?: () => void
  onSelectType?: (type: string) => void
  onOpenFormCuti?: () => void
}

const requestCategories = [
  {
    title: "Cuti",
    items: [
      {
        id: "cuti",
        name: "Cuti",
        description: "Pengajuan cuti tahunan",
        icon: Calendar,
        color: "bg-sky-500",
        lightColor: "bg-sky-50",
        textColor: "text-sky-600"
      },
      {
        id: "cuti-khusus",
        name: "Cuti Khusus",
        description: "Cuti menikah, melahirkan, dll",
        icon: Plane,
        color: "bg-indigo-500",
        lightColor: "bg-indigo-50",
        textColor: "text-indigo-600"
      }
    ]
  },
  {
    title: "Izin",
    items: [
      {
        id: "izin",
        name: "Izin",
        description: "Izin tidak masuk kerja",
        icon: FileText,
        color: "bg-emerald-500",
        lightColor: "bg-emerald-50",
        textColor: "text-emerald-600"
      },
      {
        id: "izin-telat",
        name: "Izin Datang Telat",
        description: "Izin terlambat masuk",
        icon: Clock,
        color: "bg-amber-500",
        lightColor: "bg-amber-50",
        textColor: "text-amber-600"
      },
      {
        id: "izin-pulang",
        name: "Izin Pulang Cepat",
        description: "Izin pulang lebih awal",
        icon: Home,
        color: "bg-orange-500",
        lightColor: "bg-orange-50",
        textColor: "text-orange-600"
      }
    ]
  },
  {
    title: "Kendala",
    items: [
      {
        id: "kendala-absen",
        name: "Kendala Absen",
        description: "Lapor masalah absensi",
        icon: AlertCircle,
        color: "bg-rose-500",
        lightColor: "bg-rose-50",
        textColor: "text-rose-600"
      },
      {
        id: "kendala-odometer",
        name: "Kendala Odometer",
        description: "Lapor masalah odometer",
        icon: Gauge,
        color: "bg-pink-500",
        lightColor: "bg-pink-50",
        textColor: "text-pink-600"
      }
    ]
  },
  {
    title: "Lembur",
    items: [
      {
        id: "lembur",
        name: "Lembur",
        description: "Pengajuan kerja lembur",
        icon: Timer,
        color: "bg-violet-500",
        lightColor: "bg-violet-50",
        textColor: "text-violet-600"
      }
    ]
  }
]

export function PengajuanScreen({ onBack, onSelectType, onOpenFormCuti }: PengajuanScreenProps) {
  const handleItemClick = (itemId: string) => {
    if (itemId === "cuti" || itemId === "cuti-khusus") {
      onOpenFormCuti?.()
    } else {
      onSelectType?.(itemId)
    }
  }
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border">
        <div className="flex items-center gap-3 px-4 py-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Pengajuan</h1>
            <p className="text-sm text-muted-foreground">Pilih jenis pengajuan</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* Quick Stats */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-4 text-primary-foreground">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium opacity-90">Status Pengajuan</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">2</p>
                <p className="text-xs opacity-80">Pending</p>
              </div>
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">5</p>
                <p className="text-xs opacity-80">Disetujui</p>
              </div>
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">1</p>
                <p className="text-xs opacity-80">Ditolak</p>
              </div>
            </div>
          </div>

          {/* Categories */}
          {requestCategories.map((category) => (
            <div key={category.title}>
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
                {category.title}
              </h2>
              <div className="space-y-3">
                {category.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className="w-full bg-card rounded-2xl p-4 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${item.lightColor} flex items-center justify-center`}>
                        <item.icon className={`w-6 h-6 ${item.textColor}`} />
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${item.color}`} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Bottom Spacing */}
          <div className="h-4" />
        </div>
      </div>
    </div>
  )
}
