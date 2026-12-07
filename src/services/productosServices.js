
import {
    collection,
    getDocs,
    getDoc,
    setDoc,
    doc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";

import { db } from "../Firestore/Config";

const productosDB = collection(db, "productos");

export const readProductos = async () => {
    const resp = await getDocs(productosDB);

    return resp.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id
    }));
};

export const crearProducto = async (producto) => {
    const { id, ...datosProducto } = producto;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, "productos", idLimpio);
    const documentoExistente = await getDoc(docRef);

    if (documentoExistente.exists()) {
        return null;
    }

    await setDoc(docRef, datosProducto);

    return { ...datosProducto, id: idLimpio };
};

export const actualizarProducto = async (id, producto) => {
    const docRef = doc(db, "productos", id);

    const datosActualizados = {
        nombre: producto.nombre,
        precio: producto.precio,
        stock: producto.stock,
        imagen: producto.imagen,
        detalles: producto.detalles
    };

    await updateDoc(docRef, datosActualizados);

    return { ...datosActualizados, id };
};

export const eliminarProducto = async (id) => {
    const docRef = doc(db, "productos", id);

    await deleteDoc(docRef);

    return id;
};
