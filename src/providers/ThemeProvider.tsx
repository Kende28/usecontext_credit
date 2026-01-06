import { useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export function ThemeProvider({children}) {
    const [theme, setTheme] = useState(true)

    return(
        <ThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}