"use client";

import SAVELogo from "./SAVELogo";

export default function SAVELoader() {
  return (
    <div className="fixed inset-0 bg-[#0B1121] z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-[#00B4D8]/15 rounded-full blur-3xl animate-pulse" />
          <SAVELogo size="xl" showText={false} />
        </div>
        <div className="w-8 h-8 border-2 border-[#00B4D8] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-medium text-[#94A3B8]">Cargando SAVE...</p>
      </div>
    </div>
  );
}
