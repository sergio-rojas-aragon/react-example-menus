// ResponsiveSidebarRB.tsx
import React, { useState, type JSX } from "react";
import "../layoutwrapper.css";
import SidebarDesktop from "./Sidebar-Desktop";
import SidebarMobile from "./Sidebar-Mobile";


export default function SidebarResponsive(): JSX.Element {
  return (
    <>
      {/* SIDEBAR PC */}
      <SidebarDesktop />

      <SidebarMobile />
    </>
  );
}

