"use client";

import "./globals.css";
import { useState } from "react";
import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";

export default function RootLayout({ children }) {

  const [collapsed, setCollapsed] = useState(false);

  return (
    <html lang="en">
      <body className="bg-slate-100">

        {/* SIDEBAR */}
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        {/* CONTENT AREA */}
        <div
          className={`
            flex flex-col min-h-screen
            transition-all duration-300
            ${collapsed ? "md:ml-16" : "md:ml-64"}
          `}
        >

          {/* TOPBAR */}
          <Topbar collapsed={collapsed} />

          {/* PAGE CONTENT */}
          <main className="pt-14">
            {children}
          </main>

        </div>

      </body>
    </html>
  );
}