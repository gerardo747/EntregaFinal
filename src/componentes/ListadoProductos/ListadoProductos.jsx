
import styles from "./ListadoProductos.module.css";

function ListadoProductos({
    productos = [],
    manejarEditar,
    manejarEliminar
}) {
    if (productos.length === 0) {
        return <p>No hay productos cargados.</p>;
    }

    return (
        <ul className={styles.lista}>
            {productos.map((producto) => (
                <li key={producto.id} className={styles.item}>

                    <span>{producto.nombre}</span>

                    <span>${producto.precio}</span>

                    <span>Stock: {producto.stock}</span>

                    <span>Detalle: {producto.detalles}</span>

                    <button
                        type="button"
                        onClick={() => manejarEditar(producto)}
                    >
                        Editar
                    </button>

                    <button
                        type="button"
                        onClick={() => manejarEliminar(producto.id)}
                    >
                        Eliminar
                    </button>

                </li>
            ))}
        </ul>
    );
}

export default ListadoProductos;
