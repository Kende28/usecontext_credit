import { useContext } from "react";
import { CreditContext } from "../contexts/CreditContext";

export function Credit() {
    const {credit, setCredit} = useContext(CreditContext)

    return(
        <>
            <p>Kredit: {credit}</p>
            <button onClick={() => setCredit(credit - 100)}>-100</button>
            <button onClick={() => setCredit(credit + 100)}>+100</button>
        </>
    )
}