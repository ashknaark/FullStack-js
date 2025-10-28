import { useContext } from "react";

export const CartContext = useContext({
    items : [],
    getProductQuantity : ()=> {},
    addProductToCart : ()=> {},
    removeProductFromCart : ()=> {},
    deleteProductFromCart : ()=> {},
    getTotoalAmount : ()=> {}
})

export function CartProvider({children}){

}

<CartContext.Provider value={ContextValue}>

{children}

</CartContext.Provider>