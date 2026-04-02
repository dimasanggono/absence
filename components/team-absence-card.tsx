"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface TeamMember {
  name: string
  initials: string
  status: string
  color: string
}

export function TeamAbsenceCard() {
  const teamMembers: TeamMember[] = [
    { name: "Sarah M.", initials: "SM", status: "On Vacation", color: "bg-primary" },
    { name: "John D.", initials: "JD", status: "Working", color: "bg-accent" },
    { name: "Emily R.", initials: "ER", status: "Sick Leave", color: "bg-destructive" },
  ]

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Team Today</h3>
        <button className="text-xs text-primary font-medium">View All</button>
      </div>

      <div className="space-y-3">
        {teamMembers.map((member) => (
          <div key={member.name} className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className={`${member.color} text-primary-foreground text-xs font-medium`}>
                {member.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{member.name}</p>
              <p className="text-xs text-muted-foreground">{member.status}</p>
            </div>
            <div className={`w-2 h-2 rounded-full ${member.status === "Working" ? 'bg-accent' : member.status === "Sick Leave" ? 'bg-destructive' : 'bg-primary'}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
