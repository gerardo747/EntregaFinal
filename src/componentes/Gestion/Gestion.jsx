
import { useState, useEffect } from "react";

import {
    readProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../../services/productosServices";

import ListadoProductos from "../ListadoProductos/ListadoProductos";
import FormularioProducto from "../FormularioProducto/FormularioProducto";

const estadoInicialForm = {
    id: "",
    nombre: "",
    precio: "",
    stock: "",
    imagen: "",
    detalles: ""
};

function Gestion() {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [modoEdicion, setModoEdicion] = useState(false);

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const datos = await readProductos();
                setProductos(datos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        };

        cargarProductos();
    }, []);

    const manejarCambio = (evento) => {
        const { name, value, type, checked } = evento.target;

        setDatosForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const producto = {
            id: datosForm.id.trim(),
            nombre: datosForm.nombre.trim(),
            precio: Number(datosForm.precio),
            stock: Number(datosForm.stock),
            imagen: datosForm.imagen.trim(),
            detalles: datosForm.detalles.trim()
        };

        if (
            !producto.id ||
            !producto.nombre ||
            datosForm.precio.trim() === "" ||
            !Number.isFinite(producto.precio) ||
            producto.precio <= 0 ||
            datosForm.stock.trim() === "" ||
            !Number.isInteger(producto.stock) ||
            producto.stock < 0
        ) {
            alert("Verifique los datos ingresados.");
            return;
        }

        try {
            if (modoEdicion) {
                const actualizado = await actualizarProducto(
                    producto.id,
                    producto
                );

                setProductos((prev) =>
                    prev.map((item) =>
                        item.id === actualizado.id ? actualizado : item
                    )
                );

                alert("Producto actualizado correctamente.");
            } else {
                const creado = await crearProducto(producto);

                if (!creado) {
                    alert("Ya existe un producto con ese ID.");
                    return;
                }

                setProductos((prev) => [...prev, creado]);

                alert("Producto creado correctamente.");
            }

            setDatosForm(estadoInicialForm);
            setModoEdicion(false);

        } catch (error) {
            console.error(error);
            alert("No se pudo guardar el producto.");
        }
    };

    const manejarEditar = (producto) => {
        setDatosForm({
            id: producto.id,
            nombre: producto.nombre,
            precio: String(producto.precio),
            stock: String(producto.stock),
            imagen: producto.imagen || "",
            detalles: producto.detalles || ""
        });

        setModoEdicion(true);
    };

    const manejarEliminar = async (id) => {
        const confirmar = window.confirm(
            "¿Está seguro de eliminar este producto?"
        );

        if (!confirmar) return;

        try {
            await eliminarProducto(id);

            setProductos((prev) =>
                prev.filter((producto) => producto.id !== id)
            );

            if (datosForm.id === id) {
                setDatosForm(estadoInicialForm);
                setModoEdicion(false);
            }

            alert("Producto eliminado correctamente.");

        } catch (error) {
            console.error(error);
            alert("No se pudo eliminar el producto.");
        }
    };

    const manejarCancelar = () => {
        setDatosForm(estadoInicialForm);
        setModoEdicion(false);
    };

    if (cargando) {
        return <p>Cargando productos...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>
            <h2>Gestión de productos</h2>

            <FormularioProducto
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                modoEdicion={modoEdicion}
                onCancelar={manejarCancelar}
            />

            <h2>Lista de productos</h2>

            <ListadoProductos
                productos={productos}
                manejarEditar={manejarEditar}
                manejarEliminar={manejarEliminar}
            />
        </div>
    );
}

export default Gestion;
