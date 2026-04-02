"use client"

import { 
  ChevronRight, 
  User, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut,
  Settings,
  FileText,
  Moon
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

const menuItems = [
  { icon: User, label: "Edit Profil", description: "Ubah informasi akun Anda" },
  { icon: Bell, label: "Notifikasi", description: "Atur preferensi notifikasi" },
  { icon: Shield, label: "Keamanan", description: "Password & keamanan akun" },
  { icon: FileText, label: "Dokumen", description: "Kelola dokumen pribadi" },
  { icon: Settings, label: "Pengaturan", description: "Pengaturan aplikasi" },
  { icon: HelpCircle, label: "Bantuan", description: "FAQ & dukungan" },
]

export function ProfileScreen() {
  return (
    <div className="flex flex-col h-full pb-24 bg-background">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border/50">
        <h1 className="text-lg font-semibold text-foreground text-center">Profil</h1>
      </div>

      {/* Profile Card */}
      <div className="px-4 py-4">
        <Card className="p-4 border-0 shadow-sm">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border-2 border-primary/20">
              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback className="bg-primary/10 text-primary text-lg">DA</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-base font-semibold text-foreground">Dimas Aji Anggono</h2>
              <p className="text-xs text-muted-foreground">Helpdesk | Implentator</p>
              <p className="text-xs text-primary mt-1">dimas.anggono@company.com</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-border/50">
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">98%</p>
              <p className="text-[10px] text-muted-foreground">Kehadiran</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">12</p>
              <p className="text-[10px] text-muted-foreground">Sisa Cuti</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">3</p>
              <p className="text-[10px] text-muted-foreground">Tahun</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Dark Mode Toggle */}
      <div className="px-4 mb-2">
        <Card className="p-3 border-0 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
                <Moon className="h-4 w-4 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Mode Gelap</p>
                <p className="text-[10px] text-muted-foreground">Tampilan lebih nyaman di malam hari</p>
              </div>
            </div>
            <Switch />
          </div>
        </Card>
      </div>

      {/* Menu Items */}
      <div className="px-4 flex-1 overflow-y-auto">
        <div className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <Card 
              key={item.label}
              className="p-3 border-0 shadow-sm cursor-pointer hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-[10px] text-muted-foreground">{item.description}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </Card>
          ))}
        </div>

        {/* Logout Button */}
        <Card className="p-3 mt-3 border-0 bg-red-50 cursor-pointer hover:bg-red-100 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-100 flex items-center justify-center">
              <LogOut className="h-4 w-4 text-red-600" />
            </div>
            <p className="text-sm font-medium text-red-600">Keluar</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
