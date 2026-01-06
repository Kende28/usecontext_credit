import { useState } from "react";
import { CreditContext } from "../contexts/CreditContext";

export function CreditProvider({children}) {
    const [credit, setCredit] = useState (1000)

    return(
        <CreditContext.Provider value={{credit, setCredit}}>
            {children}
        </CreditContext.Provider>
    )
}