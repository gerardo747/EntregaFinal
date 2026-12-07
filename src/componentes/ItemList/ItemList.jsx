import Item from "../Item/Item"
import Styles from "./ItemList.module.css";
function ItemList ({productos}){
return(
    <div className={Styles.contenedorProductos}>
        {
            productos.map((producto)=> (
            <Item 
           key = {producto.id}

           {...producto}
            // nombre = {producto.nombre } 
            // precio = {producto.precio } 
            // stock = {producto.stock }
            // imagen = {producto.imagen}
          
             />
            
            ))

        }
       
    </div>
)




}

export default ItemList;

