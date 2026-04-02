"use client";

import {
  Clock,
  MapPin,
  Gauge,
  FileText,
  CheckCircle,
  Users,
  Wifi,
  Grid3X3,
  FileBarChart,
  MapPinned,
  Bell,
  ChevronRight,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const quickActions = [
  {
    icon: MapPin,
    label: "Kunjungan",
    color: "bg-sky-50 text-sky-600",
    screen: "laporan-kunjungan",
  },
  {
    icon: Gauge,
    label: "Odometer",
    color: "bg-emerald-50 text-emerald-600",
    screen: "",
  },
  {
    icon: FileText,
    label: "Pengajuan",
    color: "bg-amber-50 text-amber-600",
    screen: "pengajuan",
  },
  {
    icon: CheckCircle,
    label: "Persetujuan",
    color: "bg-indigo-50 text-indigo-600",
    screen: "notifications",
  },
  {
    icon: Users,
    label: "Operasional",
    color: "bg-rose-50 text-rose-600",
    screen: "",
  },
  {
    icon: Wifi,
    label: "Offline",
    color: "bg-slate-50 text-slate-600",
    screen: "",
  },
  {
    icon: Grid3X3,
    label: "Lihat Semua",
    color: "bg-primary/10 text-primary",
    screen: "laporan",
  },
];

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const formattedTime = currentDate.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col h-full pb-20 overflow-y-auto">
      {/* Header */}
      <div className="bg-primary px-5 pt-2 pb-8 rounded-b-[2rem]">
        {/* Profile Section */}
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 border-2 border-primary-foreground/30">
            <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" />
            <AvatarFallback className="bg-primary-foreground/20 text-primary-foreground">
              DA
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-primary-foreground font-semibold text-base">
              Dimas Aji Anggono
            </h1>
            <p className="text-primary-foreground/70 text-xs">
              Helpdesk | Implentator
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-primary-foreground/80 hover:bg-primary-foreground/10"
            onClick={() => onNavigate("notifications")}
          >
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Check-in Card - Overlapping header */}
      <div className="px-4 -mt-4">
        <Card className="bg-card p-4 shadow-lg shadow-primary/5 border-0">
          {/* Date and Time */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-foreground capitalize">
              {formattedDate}
            </p>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span className="text-xs font-medium">{formattedTime} WIB</span>
            </div>
          </div>

          {/* Clock In/Out Status */}
          <div className="flex gap-3 mb-4">
            <div className="flex-1 flex items-center gap-3 bg-muted/50 rounded-xl p-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Absen Masuk</p>
                <p className="text-sm font-semibold text-foreground">--:--</p>
              </div>
            </div>
            <div className="flex-1 flex items-center gap-3 bg-muted/50 rounded-xl p-3">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Absen Keluar</p>
                <p className="text-sm font-semibold text-foreground">--:--</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-6">
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => action.screen && onNavigate(action.screen)}
              className="flex flex-col items-center gap-2 group"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${action.color} flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95`}
              >
                <action.icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-medium text-muted-foreground text-center leading-tight">
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Reports Section */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Laporan</h2>
          <button
            onClick={() => onNavigate("laporan")}
            className="text-xs text-primary font-medium flex items-center gap-0.5 hover:underline"
          >
            Lihat Semua
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="flex gap-3">
          <Card
            onClick={() => onNavigate("laporan-kehadiran")}
            className="flex-1 p-3 border-0 bg-sky-50 hover:bg-sky-100 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center">
                <FileBarChart className="h-5 w-5 text-sky-600" />
              </div>
              <div>
                <p className="text-[10px] text-sky-600/70">Laporan</p>
                <p className="text-xs font-semibold text-sky-700">Kehadiran</p>
              </div>
            </div>
          </Card>
          <Card
            onClick={() => onNavigate("laporan-kunjungan")}
            className="flex-1 p-3 border-0 bg-indigo-50 hover:bg-indigo-100 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                <MapPinned className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-[10px] text-indigo-600/70">Laporan</p>
                <p className="text-xs font-semibold text-indigo-700">
                  Kunjungan
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Announcements Section */}
      <div className="px-4 mt-6 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Pengumuman</h2>
          <button className="text-xs text-primary font-medium flex items-center gap-0.5 hover:underline">
            Lihat Semua
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <Card className="overflow-hidden border-0 shadow-sm">
          <div className="relative h-32 bg-gradient-to-br from-primary/80 to-accent/60">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-primary-foreground">
                <p className="text-lg font-bold">Selamat Bekerja!</p>
                <p className="text-xs opacity-80 mt-1">
                  Semangat menjalani hari ini
                </p>
              </div>
            </div>
            <div className="absolute bottom-2 right-2 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
