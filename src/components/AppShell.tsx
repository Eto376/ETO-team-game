import React from "react";
import { Outlet } from "react-router-dom";
import { TopBar } from "./TopBar";

export const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
};
