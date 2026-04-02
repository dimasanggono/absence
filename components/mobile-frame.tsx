"use client"

import { ReactNode } from "react"

interface MobileFrameProps {
  children: ReactNode
}

export function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="relative mx-auto w-[375px] h-[812px] bg-card rounded-[3rem] shadow-2xl shadow-foreground/5 border border-border/30 overflow-hidden">
      {/* Dynamic Island */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-foreground rounded-full z-50" />
      
      {/* Status Bar */}
      <div className="absolute top-1.5 left-0 right-0 px-8 py-2 flex justify-between items-center z-40">
        <span className="text-xs font-semibold text-foreground">12:30</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5 items-end">
            <div className="w-1 h-1.5 bg-foreground rounded-full" />
            <div className="w-1 h-2 bg-foreground rounded-full" />
            <div className="w-1 h-2.5 bg-foreground rounded-full" />
            <div className="w-1 h-3 bg-foreground rounded-full" />
          </div>
          <svg className="w-4 h-4 text-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
          </svg>
          <div className="w-6 h-3 border-2 border-foreground rounded-sm ml-1 relative">
            <div className="absolute inset-0.5 right-1 bg-foreground rounded-[1px]" />
            <div className="absolute -right-1 top-0.5 w-0.5 h-1.5 bg-foreground rounded-r" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="h-full w-full pt-12 overflow-hidden bg-background">
        {children}
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/20 rounded-full" />
    </div>
  )
}
