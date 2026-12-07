
import Styles from "./ItemDetalle.module.css";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function ItemDetalle() {

    const { id } = useParams();

    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {

        fetch("/data/productos.json")
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error("No se pudo cargar la información");
                }

                return respuesta.json();
            })
            .then((datos) => {
                setProductos(datos);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });

    }, []);

    if (cargando) {
        return <p>Cargando producto...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    const productoId = productos.find(
        (producto) => String(producto.id) === id
    );

    if (!productoId) {
        return (
            <>
                <h2>Producto no encontrado</h2>
                <Link to="/productos">Volver a productos</Link>
            </>
        );
    }

    return (

        <div className={Styles.card}>

            <img
                src={productoId.imagen}
                alt={productoId.nombre}
                className={Styles.imagen}
            />

            <div className={Styles.cardTitle}>

                <h3>{productoId.nombre}</h3>

            </div>

           

            

            <p>{productoId.detalles}</p>

            <Link to="/productos">
                Volver a productos
            </Link>

        </div>

    );
}

export default ItemDetalle;
