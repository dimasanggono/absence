"use client"

import { useState } from "react"
import { ArrowLeft, Calendar, FileText, Upload, X, ChevronDown, Clock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface FormCutiScreenProps {
  onBack: () => void
}

const leaveTypes = [
  { id: "tahunan", label: "Cuti Tahunan", remaining: 12, color: "bg-sky-500" },
  { id: "sakit", label: "Cuti Sakit", remaining: 6, color: "bg-rose-500" },
  { id: "melahirkan", label: "Cuti Melahirkan", remaining: 90, color: "bg-pink-500" },
  { id: "menikah", label: "Cuti Menikah", remaining: 3, color: "bg-violet-500" },
  { id: "keluarga", label: "Cuti Keluarga Meninggal", remaining: 3, color: "bg-slate-500" },
]

export function FormCutiScreen({ onBack }: FormCutiScreenProps) {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [showTypeDropdown, setShowTypeDropdown] = useState(false)
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [reason, setReason] = useState("")
  const [attachment, setAttachment] = useState<string | null>(null)
  const [delegateTo, setDelegateTo] = useState("")

  const selectedLeaveType = leaveTypes.find(t => t.id === selectedType)

  const calculateDays = () => {
    if (!startDate || !endDate) return 0
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
    return diffDays
  }

  const totalDays = calculateDays()

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="bg-primary px-4 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-primary-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-primary-foreground">Pengajuan Cuti</h1>
            <p className="text-sm text-primary-foreground/70">Ajukan permohonan cuti Anda</p>
          </div>
        </div>

        {/* Leave Balance Card */}
        {selectedLeaveType && (
          <Card className="p-4 border-0 bg-white/10 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-primary-foreground/70">Sisa Cuti {selectedLeaveType.label}</p>
                <p className="text-2xl font-bold text-primary-foreground">{selectedLeaveType.remaining} <span className="text-sm font-normal">hari</span></p>
              </div>
              <div className={`w-12 h-12 rounded-full ${selectedLeaveType.color} flex items-center justify-center`}>
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-auto px-4 py-5 space-y-5">
        {/* Leave Type Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Jenis Cuti</label>
          <div className="relative">
            <button
              onClick={() => setShowTypeDropdown(!showTypeDropdown)}
              className="w-full p-4 bg-card border border-border rounded-2xl flex items-center justify-between hover:border-primary/50 transition-colors"
            >
              <span className={selectedLeaveType ? "text-foreground" : "text-muted-foreground"}>
                {selectedLeaveType ? selectedLeaveType.label : "Pilih jenis cuti"}
              </span>
              <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${showTypeDropdown ? "rotate-180" : ""}`} />
            </button>

            {showTypeDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl shadow-lg z-10 overflow-hidden">
                {leaveTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setSelectedType(type.id)
                      setShowTypeDropdown(false)
                    }}
                    className="w-full p-4 flex items-center justify-between hover:bg-muted transition-colors border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${type.color}`} />
                      <span className="text-foreground">{type.label}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{type.remaining} hari tersisa</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Date Range */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Tanggal Mulai</label>
            <div className="relative">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-4 pr-10 bg-card border border-border rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Tanggal Selesai</label>
            <div className="relative">
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full p-4 pr-10 bg-card border border-border rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Duration Summary */}
        {totalDays > 0 && (
          <Card className="p-4 border-0 bg-primary/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Durasi Cuti</p>
                <p className="text-lg font-bold text-primary">{totalDays} Hari</p>
              </div>
              {selectedLeaveType && totalDays > selectedLeaveType.remaining && (
                <div className="ml-auto flex items-center gap-1 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-xs">Melebihi sisa cuti</span>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Delegate To */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Delegasi Tugas Kepada</label>
          <input
            type="text"
            value={delegateTo}
            onChange={(e) => setDelegateTo(e.target.value)}
            placeholder="Nama rekan kerja"
            className="w-full p-4 bg-card border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        {/* Reason */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Alasan Cuti</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Jelaskan alasan pengajuan cuti Anda..."
            rows={4}
            className="w-full p-4 bg-card border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
          />
        </div>

        {/* Attachment */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Lampiran (Opsional)</label>
          {!attachment ? (
            <button 
              onClick={() => setAttachment("document.pdf")}
              className="w-full p-6 border-2 border-dashed border-border rounded-2xl flex flex-col items-center gap-2 hover:border-primary/50 hover:bg-primary/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Upload className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">Upload Dokumen</p>
                <p className="text-xs text-muted-foreground">PDF, JPG, PNG (Maks. 5MB)</p>
              </div>
            </button>
          ) : (
            <div className="p-4 bg-card border border-border rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{attachment}</p>
                  <p className="text-xs text-muted-foreground">245 KB</p>
                </div>
              </div>
              <button 
                onClick={() => setAttachment(null)}
                className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center hover:bg-destructive/20 transition-colors"
              >
                <X className="h-4 w-4 text-destructive" />
              </button>
            </div>
          )}
        </div>

        {/* Info Card */}
        <Card className="p-4 border-0 bg-amber-50">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
              <AlertCircle className="h-4 w-4 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-amber-800">Informasi Penting</p>
              <p className="text-xs text-amber-700 mt-1">Pengajuan cuti harus diajukan minimal 3 hari kerja sebelum tanggal mulai cuti. Persetujuan akan diberikan oleh atasan langsung.</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Action */}
      <div className="p-4 bg-card border-t border-border">
        <Button 
          className="w-full h-14 rounded-2xl text-base font-semibold"
          disabled={!selectedType || !startDate || !endDate || !reason}
        >
          Ajukan Cuti
        </Button>
      </div>
    </div>
  )
}
