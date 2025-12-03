import { useContext } from "react";
import { LayoutContext, type LayoutContextType } from "../app/providers/LayoutContext";

export const useLayout = () : LayoutContextType => {
    const context = useContext(LayoutContext);
    if (context === undefined) {
        throw new Error('useLayout tiene que ser dentro de Layout provider');
    }
    return context;
}
