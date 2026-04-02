"use client"

import { Check, X, Bell, Calendar, User } from "lucide-react"

interface Notification {
  id: string
  type: "approval" | "reminder" | "info"
  title: string
  message: string
  time: string
  isRead: boolean
}

export function NotificationsScreen() {
  const notifications: Notification[] = [
    {
      id: "1",
      type: "approval",
      title: "Request Approved",
      message: "Your vacation leave request for Mar 5-7 has been approved by Sarah M.",
      time: "2 hours ago",
      isRead: false
    },
    {
      id: "2",
      type: "reminder",
      title: "Upcoming Leave",
      message: "Reminder: Your vacation starts in 3 days.",
      time: "Yesterday",
      isRead: false
    },
    {
      id: "3",
      type: "info",
      title: "Team Update",
      message: "Emily R. will be on sick leave tomorrow.",
      time: "2 days ago",
      isRead: true
    },
    {
      id: "4",
      type: "info",
      title: "Policy Update",
      message: "New leave policy has been updated. Please review the changes.",
      time: "1 week ago",
      isRead: true
    }
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case "approval":
        return <Check className="w-4 h-4" />
      case "reminder":
        return <Calendar className="w-4 h-4" />
      default:
        return <Bell className="w-4 h-4" />
    }
  }

  const getIconBg = (type: string) => {
    switch (type) {
      case "approval":
        return "bg-emerald-100 text-emerald-600"
      case "reminder":
        return "bg-amber-100 text-amber-600"
      default:
        return "bg-primary/10 text-primary"
    }
  }

  return (
    <div className="h-full bg-background overflow-y-auto pb-24">
      {/* Header */}
      <div className="pt-12 px-5 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
            <p className="text-sm text-muted-foreground mt-1">Stay updated with your requests</p>
          </div>
          <button className="text-xs text-primary font-medium">Mark all read</button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-5 space-y-3">
        {notifications.map((notification) => (
          <div 
            key={notification.id}
            className={`p-4 rounded-2xl border transition-colors ${
              notification.isRead 
                ? 'bg-card border-border' 
                : 'bg-primary/5 border-primary/20'
            }`}
          >
            <div className="flex gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getIconBg(notification.type)}`}>
                {getIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground text-sm">{notification.title}</h3>
                  {!notification.isRead && (
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{notification.message}</p>
                <p className="text-xs text-muted-foreground/70 mt-2">{notification.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
