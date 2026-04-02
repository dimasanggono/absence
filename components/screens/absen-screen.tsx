"use client";

import { useState, useEffect, useRef } from "react";
import {
  Camera,
  CheckCircle,
  MapPin,
  Clock,
  ShieldCheck,
  ScanFace,
  X,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AbsenStep = "ready" | "scanning" | "success";

export function AbsenScreen() {
  const [step, setStep] = useState<AbsenStep>("ready");
  const [scanProgress, setScanProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = currentTime.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const startScan = () => {
    setStep("scanning");
    setScanProgress(0);

    scanIntervalRef.current = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
          setStep("success");
          return 100;
        }
        return prev + 2;
      });
    }, 60);
  };

  const resetScan = () => {
    setStep("ready");
    setScanProgress(0);
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
  };

  return (
    <div className="flex flex-col h-full pb-20 overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white font-semibold text-lg">Absensi</h1>
            <p className="text-slate-400 text-xs mt-0.5">Face Recognition</p>
          </div>
          <div className="text-right">
            <p className="text-white font-mono text-lg font-semibold">
              {formattedTime}
            </p>
            <p className="text-slate-400 text-xs capitalize">{formattedDate}</p>
          </div>
        </div>
      </div>

      {/* Camera Viewport */}
      <div className="flex-1 flex flex-col items-center justify-center px-5">
        <div className="relative w-56 h-56 mb-6">
          {/* Outer glow ring */}
          <div
            className={cn(
              "absolute inset-0 rounded-full transition-all duration-700",
              step === "scanning" && "animate-pulse",
              step === "success"
                ? "shadow-[0_0_40px_rgba(34,197,94,0.3)]"
                : "shadow-[0_0_40px_rgba(99,102,241,0.2)]",
            )}
          />

          {/* Face outline circle */}
          <div
            className={cn(
              "absolute inset-0 rounded-full border-2 transition-all duration-500",
              step === "success"
                ? "border-emerald-400"
                : step === "scanning"
                  ? "border-indigo-400"
                  : "border-slate-600",
            )}
          >
            {/* Corner brackets */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
            >
              {/* Top-left */}
              <path
                d="M 40 20 L 20 20 L 20 40"
                fill="none"
                stroke={step === "success" ? "#34d399" : "#818cf8"}
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Top-right */}
              <path
                d="M 160 20 L 180 20 L 180 40"
                fill="none"
                stroke={step === "success" ? "#34d399" : "#818cf8"}
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Bottom-left */}
              <path
                d="M 20 160 L 20 180 L 40 180"
                fill="none"
                stroke={step === "success" ? "#34d399" : "#818cf8"}
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Bottom-right */}
              <path
                d="M 180 160 L 180 180 L 160 180"
                fill="none"
                stroke={step === "success" ? "#34d399" : "#818cf8"}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Scanning line animation */}
          {step === "scanning" && (
            <div
              className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent rounded-full transition-all duration-100"
              style={{ top: `${20 + (scanProgress / 100) * 60}%` }}
            />
          )}

          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            {step === "ready" && (
              <div className="text-center">
                <ScanFace className="h-16 w-16 text-slate-500 mx-auto mb-2" />
                <p className="text-slate-500 text-xs">Posisikan wajah Anda</p>
              </div>
            )}
            {step === "scanning" && (
              <div className="text-center">
                <ScanFace className="h-16 w-16 text-indigo-400 mx-auto mb-2 animate-pulse" />
                <p className="text-indigo-300 text-xs font-medium">
                  Memindai...
                </p>
              </div>
            )}
            {step === "success" && (
              <div className="text-center animate-in zoom-in-50 duration-300">
                <CheckCircle className="h-16 w-16 text-emerald-400 mx-auto mb-2" />
                <p className="text-emerald-300 text-xs font-medium">
                  Terverifikasi!
                </p>
              </div>
            )}
          </div>

          {/* Progress ring */}
          {step === "scanning" && (
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="49%"
                fill="none"
                stroke="rgba(99,102,241,0.3)"
                strokeWidth="3"
                strokeDasharray={`${scanProgress * 3.45} ${345 - scanProgress * 3.45}`}
                className="transition-all duration-100"
              />
            </svg>
          )}
        </div>

        {/* Scan percentage */}
        {step === "scanning" && (
          <p className="text-indigo-300 font-mono text-2xl font-bold mb-4">
            {scanProgress}%
          </p>
        )}

        {/* Status text */}
        <div className="text-center mb-6">
          {step === "ready" && (
            <p className="text-slate-400 text-sm">
              Tekan tombol di bawah untuk memulai absensi
            </p>
          )}
          {step === "scanning" && (
            <p className="text-indigo-300 text-sm">
              Harap tetap diam, sedang memverifikasi wajah...
            </p>
          )}
          {step === "success" && (
            <>
              <p className="text-emerald-300 text-sm font-semibold mb-1">
                Absen Masuk Berhasil!
              </p>
              <p className="text-slate-400 text-xs">
                Tercatat pada {formattedTime} WIB
              </p>
            </>
          )}
        </div>

        {/* Action button */}
        {step === "ready" && (
          <Button
            onClick={startScan}
            className="w-full max-w-xs h-12 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            <Camera className="h-5 w-5 mr-2" />
            Mulai Scan Wajah
          </Button>
        )}
        {step === "success" && (
          <Button
            onClick={resetScan}
            variant="outline"
            className="w-full max-w-xs h-12 rounded-2xl border-slate-700 text-slate-300 hover:bg-slate-800 font-semibold"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Scan Ulang
          </Button>
        )}
      </div>

      {/* Bottom info cards */}
      <div className="px-5 pb-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-slate-800/50 border-slate-700/50 p-3">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span className="text-[10px] text-slate-400 font-medium">
                Lokasi
              </span>
            </div>
            <p className="text-xs text-white font-medium">Kantor Pusat</p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Dalam radius 100m
            </p>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700/50 p-3">
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-[10px] text-slate-400 font-medium">
                Status
              </span>
            </div>
            <p className="text-xs text-white font-medium">
              {step === "success" ? "Hadir" : "Belum Absen"}
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {step === "success" ? "Tepat Waktu" : "Shift Pagi"}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
