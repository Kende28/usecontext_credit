import { useContext } from "react"
import { CartContext } from "../contexts/CartContext"

const Shirts = [
    "Póló 1",
    "Póló 2",
    "Póló 3",
    "Póló 4",
    "Póló 5",
]

export function Shirt() {
    const {cart, setCart} = useContext(CartContext)
    
    return<>
    
    </>
}