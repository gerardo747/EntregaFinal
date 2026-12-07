
import React from 'react';
import { useCart } from '../../context/CartContext';

const Cart = () => {

    const {
        cart,
        clearCart,
        getCartQuantity,
        getCartTotal
    } = useCart();

    return (

        <div>

            <h1>Carrito de Compras</h1>

            {cart.length === 0 ? (

                <p>Tu carrito está vacío.</p>

            ) : (

                <>

                    
{cart.map((item) => (

    <div key={item.id}>

        <img
            src={item.imagen}
            alt={item.nombre}
            width="100"
        />

        <h3>{item.nombre}</h3>

        <p>Precio unitario: ${item.precio}</p>

        <p>Cantidad: {item.quantity}</p>

        <p>
            Subtotal: ${item.precio * item.quantity}
        </p>

    </div>

))}


                    <hr />

                    <p>
                        Cantidad total de productos: {getCartQuantity()}
                    </p>

                    <h2>
                        Total: ${getCartTotal()}
                    </h2>

                    <button onClick={clearCart}>
                        Vaciar carrito
                    </button>

                </>

            )}

        </div>

    );
};

export default Cart;
