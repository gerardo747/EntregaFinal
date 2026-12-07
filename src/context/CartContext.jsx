
import { createContext, useContext, useState } from "react";

export const CartContext = createContext();

export const useCart = () => {

    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            'useCart debe ser usado dentro de un Provider'
        );
    }

    return context;
};

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);

    
const addToCart = (product, quantity) => {

    if (quantity <= 0) {
        return;
    }

    const itemInCart = cart.find(
        item => item.id === product.id
    );

    const cantidadActual = itemInCart
        ? itemInCart.quantity
        : 0;

    if (cantidadActual + quantity > product.stock) {
        alert("No hay suficiente stock disponible.");
        return;
    }

    if (itemInCart) {

        const updatedCart = cart.map(item =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
        );

        setCart(updatedCart);

    } else {

        setCart(prevCart => [
            ...prevCart,
            { ...product, quantity }
        ]);

    }
};


    const clearCart = () => {
        setCart([]);
    };

    const getCartQuantity = () => {
        return cart.reduce(
            (total, item) => total + item.quantity, 0
        );
    };

    const getCartTotal = () => {
        return cart.reduce(
            (acc, item) => acc + item.precio * item.quantity, 0
        );
    };

    return (

        <CartContext.Provider
            value={{
                cart,
                addToCart,
                clearCart,
                getCartQuantity,
                getCartTotal
            }}
        >

            {children}

        </CartContext.Provider>

    );
};
