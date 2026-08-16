"use client";

import { Bell } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center px-6">
      <div className="ml-auto flex items-center gap-4">
        <Bell size={20} />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-600" />
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}