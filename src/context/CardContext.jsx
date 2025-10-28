import { createContext, useState } from 'react';
import { getProductData } from '../data/items';

export const CartContext = createContext({
    items: [],
    getProductQuantity: () => {},
    addItemToCart: () => {},
    removeItemFromCart: () => {},
    deleteItemFromCart: () => {},
    getTotalAmount: () => {},
});

export function CartProvider({ children }) {
    const [cartProducts, setCartProducts] = useState([]);

    function getProductQuantity(id) {
        const quantity = cartProducts.find((item) => item.id == id)?.quantity;
        return quantity ?? 0;
    }

    function addItemToCart(id) {
        const quantity = getProductQuantity(id);
        if (quantity === 0) {
            setCartProducts([...cartProducts, { id, quantity: 1 }]);
        } else {
            setCartProducts(
                cartProducts.map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        }
    }

    function deleteItemFromCart(id) {
        setCartProducts((prev) => prev.filter((item) => item.id !== id));
    }

    function removeItemFromCart(id) {
        const quantity = getProductQuantity(id);
        if (quantity <= 1) {
            deleteItemFromCart(id);
        } else {
            setCartProducts(
                cartProducts.map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
            );
        }
    }

    function getTotalAmount() {
        return cartProducts.reduce((total, item) => {
            const productData = getProductData(item.id);
            return total + productData.price * item.quantity;
        }, 0);
    }

    const contextValue = {
        items: cartProducts,
        getProductQuantity,
        addItemToCart,
        removeItemFromCart,
        deleteItemFromCart,
        getTotalAmount,
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
}
