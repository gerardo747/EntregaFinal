
import { Link } from "react-router-dom";
import Styles from "./Item.module.css";
import { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";



function Item({ id, nombre, precio, imagen, stock }) {

    const [cantidad, setCantidad] = useState(0);
    const [esFavorito, setFavorito] = useState(false);

    useEffect(() => {
        console.log("El componente se renderizó.");
    }, []);

const {addToCart} = useCart();



    const incrementar = () => {
        if (cantidad < stock) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    };

    // const agregarAlCarrito = () => {
    //     alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito`);
    // };

  const handleAddToCart = () => {

    if (cantidad === 0) {
        alert("Seleccioná una cantidad antes de agregar al carrito");
        return;
    }

    addToCart({ id, nombre, precio, imagen, stock }, cantidad);

    alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito`);

    setCantidad(0);
};


    const marcarComoFavorito = () => {
        setFavorito(!esFavorito);
    };

    return (
        <div className={Styles.card}>

            <img src={imagen} alt={nombre} />

            <div className={Styles.cardTitle}>

                <h3>{nombre}</h3>

                <span
                    className={Styles.favorito}
                    onClick={marcarComoFavorito}
                >
                    {esFavorito ? '⭐' : '☆'}
                </span>

            </div>

            <p>Precio: ${precio}</p>
            <p>Stock: {stock}</p>

            <div className={Styles.contador}>

                <button onClick={decrementar}>-</button>

                <p>{cantidad}</p>

                <button onClick={incrementar}>+</button>

            </div>

            <Link to={`/productos/${id}`}>
                + Info...
            </Link>

            <button onClick={handleAddToCart}>
                Agregar al carrito
            </button>

        </div>
    );
}

export default Item;
