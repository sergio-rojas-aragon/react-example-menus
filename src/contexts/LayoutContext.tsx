import { createContext, useState, type JSX, type ReactNode } from "react";


export interface LayoutContextType {
    collapsedMenu: boolean
    showMobileMenu: boolean
    toggleMenus: () => void
    hideMenus: () => void
    setShowMobileMenu:( value : boolean) => void
}

export const LayoutContext = createContext({}  as LayoutContextType);

interface MenuProviderProps {
  children: JSX.Element | JSX.Element[]
}

export const LayoutProvider = ({ children }: MenuProviderProps) => {
    const [collapsedMenu, setCollapsedMenu] = useState<boolean>(false);
    const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);

    const toggleMenus = () => {
      setCollapsedMenu((prev) => !prev);
      console.log("toggleMenus", collapsedMenu);
    };
    const hideMenus = () => {
      setCollapsedMenu(false);
    };

    const handleSetMobileMenu = ( value: boolean) => {
      setShowMobileMenu(value);
    };

    const value: LayoutContextType = {
      toggleMenus,
      collapsedMenu,
      hideMenus,
      setShowMobileMenu : handleSetMobileMenu,
      showMobileMenu
    };

    return(
// La sintaxis JSX del Provider
        <LayoutContext.Provider value={value}>
            {children}
        </LayoutContext.Provider>
    )
}


