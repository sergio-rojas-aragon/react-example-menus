import { createContext, useState, type JSX, type ReactNode } from "react";


export interface LayoutContextType {
    sidebarCollapsed: boolean
    showMobileMenu: boolean
    setShowMobileMenu:( value : boolean) => void
    handleSubItemClick: () => void
    openConfig: boolean
    handleOpenConfig: (value: boolean) => void
    handleCollapsedMenu: ( value : boolean) => void
    handleSidebarCollapsed: ( value : boolean) => void
    toggleSidebar: () => void
    toggleMainMenus: () => void
}

export const LayoutContext = createContext({}  as LayoutContextType);

interface MenuProviderProps {
  children: JSX.Element | JSX.Element[]
}

export const LayoutProvider = ({ children }: MenuProviderProps) => {
    const [sidebarCollapsed, setsidebarCollapsed] = useState<boolean>(false);
    const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);
    const [openConfig, setOpenConfig] = useState<boolean>(false);


    const toggleSidebar = () => {
      setsidebarCollapsed(prev => !prev);
    }

    const toggleMainMenus = () => {
      console.log("toggleMainMenus", sidebarCollapsed);
      if(sidebarCollapsed){
        setsidebarCollapsed(false);
      }
    }    
    
    const handleSidebarCollapsed = ( value: boolean) => {
      setsidebarCollapsed(value);
    };    


    const handleCollapsedMenu = ( value: boolean) => {
      setShowMobileMenu(value);
    };    

    const handleSetMobileMenu = ( value: boolean) => {
      setShowMobileMenu(value);
    };

    const handleOpenConfig = (value: boolean) => {
      console.log("context handleOpenConfig", value);
      setOpenConfig(value);
    };

    // al pinchar un item, se tiene que minimizar el sidebar y cerrar el submenú
    const handleSubItemClick = () => {
      
      setOpenConfig(false); // cierra submenú
      setsidebarCollapsed(true); // minimiza sidebar PC
      // hideMenus();
      // setShowMobileMenu(false); // cierra menú móvil

      console.log("context handleSubItemClick", openConfig, sidebarCollapsed);
    };


  const value: LayoutContextType = {
    sidebarCollapsed,
    setShowMobileMenu: handleSetMobileMenu,
    showMobileMenu,
    handleSubItemClick,
    openConfig,
    handleOpenConfig,
    handleCollapsedMenu,
    handleSidebarCollapsed,
    toggleSidebar,
    toggleMainMenus
  };

    return(
// La sintaxis JSX del Provider
        <LayoutContext.Provider value={value}>
            {children}
        </LayoutContext.Provider>
    )
}


