"use client";

import { useState, useCallback } from "react";
import { MobileFrame } from "@/components/mobile-frame";
import { BottomNavigation } from "@/components/bottom-navigation";
import { HomeScreen } from "@/components/screens/home-screen";
import { RekapScreen } from "@/components/screens/rekap-screen";
import { MessagesScreen } from "@/components/screens/messages-screen";
import { ProfileScreen } from "@/components/screens/profile-screen";
import { AbsenScreen } from "@/components/screens/absen-screen";
import { LaporanScreen } from "@/components/screens/laporan-screen";
import { LaporanKehadiranScreen } from "@/components/screens/laporan-kehadiran-screen";
import { LaporanKunjunganScreen } from "@/components/screens/laporan-kunjungan-screen";
import { PengajuanScreen } from "@/components/screens/pengajuan-screen";
import { FormCutiScreen } from "@/components/screens/form-cuti-screen";
import { NotificationsScreen } from "@/components/screens/notifications-screen";
import { NewRequestScreen } from "@/components/screens/new-request-screen";
import { CalendarScreen } from "@/components/screens/calendar-screen";

// Bottom nav tab IDs
const TAB_IDS = ["home", "rekap", "messages", "profile", "absen"];

export default function AbsenceApp() {
  const [screenStack, setScreenStack] = useState<string[]>(["home"]);

  const currentScreen = screenStack[screenStack.length - 1];

  // Derive active tab from stack base (first item or current if it's a tab)
  const activeTab = TAB_IDS.includes(currentScreen)
    ? currentScreen
    : screenStack.find((s) => TAB_IDS.includes(s)) || "home";

  const pushScreen = useCallback((screen: string) => {
    setScreenStack((prev) => [...prev, screen]);
  }, []);

  const popScreen = useCallback(() => {
    setScreenStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const handleTabChange = useCallback((tab: string) => {
    // Tab change resets the stack to just that tab
    setScreenStack([tab]);
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen onNavigate={pushScreen} />;
      case "rekap":
        return <RekapScreen />;
      case "messages":
        return <MessagesScreen />;
      case "profile":
        return <ProfileScreen />;
      case "absen":
        return <AbsenScreen />;
      case "laporan":
        return (
          <LaporanScreen
            onBack={popScreen}
            onOpenKehadiran={() => pushScreen("laporan-kehadiran")}
            onOpenKunjungan={() => pushScreen("laporan-kunjungan")}
          />
        );
      case "laporan-kehadiran":
        return <LaporanKehadiranScreen onBack={popScreen} />;
      case "laporan-kunjungan":
        return <LaporanKunjunganScreen onBack={popScreen} />;
      case "pengajuan":
        return (
          <PengajuanScreen
            onBack={popScreen}
            onOpenFormCuti={() => pushScreen("form-cuti")}
          />
        );
      case "form-cuti":
        return <FormCutiScreen onBack={popScreen} />;
      case "notifications":
        return <NotificationsScreen />;
      case "new-request":
        return <NewRequestScreen onClose={popScreen} />;
      case "calendar":
        return <CalendarScreen />;
      default:
        return <HomeScreen onNavigate={pushScreen} />;
    }
  };

  return (
    <main className="min-h-screen bg-muted/50 flex items-center justify-center p-4 md:p-8">
      <div className="relative">
        <MobileFrame>
          <div className="relative h-full">
            {renderScreen()}
            <BottomNavigation
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />
          </div>
        </MobileFrame>

        {/* App Info */}
        <div className="text-center mt-6">
          <h2 className="text-lg font-semibold text-foreground">Absensi App</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Modern Attendance Management
          </p>
        </div>
      </div>
    </main>
  );
}
