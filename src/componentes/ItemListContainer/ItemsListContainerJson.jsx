import ItemList from "../ItemList/ItemList";
 import { useState, useEffect } from "react";

 
function ItemListContainer() {
 
    
//   ];

    const [productos, setProductos] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        fetch('/data/productos.json')
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la información de los productos');

                } return respuesta.json();
            }).then((datos) => { setProductos(datos); })
            .catch((error) => {
                setError(error.message);

            }).finally(() => { setCargando(false); });
    }, []);
    if (cargando) { return <p>Cargando productos, por favor espere...</p>; }

    if (error) { return <p>Error: {error}</p>; }
  
  return(


        <>
        <h1>Nuestros productos</h1>
        <ItemList productos={productos} />

        </>

      
   
    
  
  );


}


export default ItemListContainer;