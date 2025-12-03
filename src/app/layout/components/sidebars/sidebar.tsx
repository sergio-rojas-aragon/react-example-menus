// ResponsiveSidebarRB.tsx
import React, { useState, type JSX } from "react";
import "../../styles/layout.styles.css";
import SidebarMobile from "./sidebar.mobile";
import SidebarDesktopRecursivo from "./sidebar.desktop";


export default function SidebarResponsive(): JSX.Element {
  return (
    <>
      {/* SIDEBAR PC */}
      <SidebarDesktopRecursivo />

      <SidebarMobile />
    </>
  );
}

