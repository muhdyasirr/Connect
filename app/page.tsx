"use client";

import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Contact from "../components/Contact";
import Navbar from "../components/Navbar";
import { ToastProvider } from "../components/ToastProvider";

export default function DashboardPage() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-black p-4">

        <Navbar />

        <div className="flex gap-6 mt-6">

       
          <Sidebar
            selectedUserId={selectedUserId}
            onSelectUser={setSelectedUserId}
            refreshTrigger={refresh}
          />

          
          <Contact
            selectedUserId={selectedUserId}
            onRefresh={() => setRefresh((prev) => prev + 1)}
            clearSelectedUser={() => setSelectedUserId(null)}
            
          />

        </div>
      </div>
    </ToastProvider>
  );
}
