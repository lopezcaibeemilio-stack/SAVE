"use client";

import { ReactNode } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { ExamProvider } from "@/contexts/ExamContext";
import ChatBot from "@/components/ChatBot";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ExamProvider>
        {children}
        <ChatBot />
      </ExamProvider>
    </AuthProvider>
  );
}
