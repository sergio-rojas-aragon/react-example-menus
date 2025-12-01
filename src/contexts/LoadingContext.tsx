import { createContext, useCallback, useState, type JSX } from "react"


export interface LoadingProps{
    isLoading: boolean
    showLoading: () => void
    hideLoading: () => void
}

export const LoadingContext = createContext({}  as LoadingProps);

interface LoadingProviderProps {
  children: JSX.Element | JSX.Element[]
}


export const LoadingProvider = ({ children } : LoadingProviderProps)  => {

    const [isLoading, setIsLoading] = useState(false);
    
    const showLoading = useCallback(() => {
        setIsLoading(true);
    }, []);

    const hideLoading = useCallback(() => {
        setIsLoading(false);
    }, []);

    return (
        <LoadingContext.Provider
        value = {{
            isLoading, 
            showLoading,
            hideLoading
        }}
        >
            {children}
        </LoadingContext.Provider>
    )
}
