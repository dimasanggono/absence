"use client"

interface LeaveBalanceProps {
  type: string
  total: number
  used: number
  color: string
}

export function LeaveBalanceCard({ type, total, used, color }: LeaveBalanceProps) {
  const remaining = total - used
  const percentage = (used / total) * 100

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{type}</span>
        <span className="text-xs text-muted-foreground">{used}/{total} days</span>
      </div>
      
      <div className="flex items-end justify-between mb-3">
        <span className="text-3xl font-bold text-foreground">{remaining}</span>
        <span className="text-sm text-muted-foreground">remaining</span>
      </div>
      
      {/* Progress Bar */}
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500"
          style={{ 
            width: `${percentage}%`,
            backgroundColor: color
          }}
        />
      </div>
    </div>
  )
}
