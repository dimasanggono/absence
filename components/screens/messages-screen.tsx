"use client"

import { Search, Check, CheckCheck } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const messages = [
  {
    id: 1,
    name: "HR Department",
    avatar: "",
    initials: "HR",
    lastMessage: "Pengajuan cuti Anda telah disetujui",
    time: "09:30",
    unread: 2,
    isRead: false,
  },
  {
    id: 2,
    name: "Ahmad Fadli",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    initials: "AF",
    lastMessage: "Bisa bantu cover shift besok?",
    time: "Kemarin",
    unread: 0,
    isRead: true,
  },
  {
    id: 3,
    name: "System Notification",
    avatar: "",
    initials: "SN",
    lastMessage: "Reminder: Lengkapi data kehadiran minggu ini",
    time: "Kemarin",
    unread: 1,
    isRead: false,
  },
  {
    id: 4,
    name: "Rina Kusuma",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    initials: "RK",
    lastMessage: "Terima kasih sudah membantu kemarin",
    time: "2 hari lalu",
    unread: 0,
    isRead: true,
  },
  {
    id: 5,
    name: "Manager - Budi Santoso",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    initials: "BS",
    lastMessage: "Meeting jam 2 siang ya di ruang meeting",
    time: "3 hari lalu",
    unread: 0,
    isRead: true,
  },
]

export function MessagesScreen() {
  return (
    <div className="flex flex-col h-full pb-24 bg-background">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border/50">
        <h1 className="text-lg font-semibold text-foreground text-center">Pesan</h1>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari pesan..." 
            className="pl-10 h-10 bg-muted/50 border-0 rounded-xl"
          />
        </div>
      </div>

      {/* Messages List */}
      <div className="flex-1 px-4 overflow-y-auto">
        <div className="flex flex-col gap-2">
          {messages.map((message) => (
            <Card 
              key={message.id} 
              className={`p-3 border-0 cursor-pointer transition-colors hover:bg-muted/30 ${
                message.unread > 0 ? 'bg-primary/5' : 'bg-card'
              }`}
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  {message.avatar ? (
                    <AvatarImage src={message.avatar} />
                  ) : null}
                  <AvatarFallback className={message.unread > 0 ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}>
                    {message.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className={`text-sm truncate ${message.unread > 0 ? 'font-semibold text-foreground' : 'font-medium text-foreground'}`}>
                      {message.name}
                    </p>
                    <span className={`text-[10px] ${message.unread > 0 ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
                      {message.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <div className="flex items-center gap-1 flex-1 min-w-0">
                      {message.isRead && (
                        <CheckCheck className="h-3 w-3 text-primary shrink-0" />
                      )}
                      {!message.isRead && message.unread === 0 && (
                        <Check className="h-3 w-3 text-muted-foreground shrink-0" />
                      )}
                      <p className={`text-xs truncate ${message.unread > 0 ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {message.lastMessage}
                      </p>
                    </div>
                    {message.unread > 0 && (
                      <span className="ml-2 flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold">
                        {message.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
