import style from "./TarjetaProducto.module.css";

function TarjetaProducto ({imagen, nombre,precio,stock}){
return(
    <article className={ style.tarjeta}>

    <img className={style.imagen} 
    src={imagen}
    alt={nombre}
    
    />

    <div className={style.contenido}>
   

 <h3 className={style.nombre}>
    {nombre}
 </h3>

 <p className={style.precio}>
    ${precio.toLocaleString("es-AR")}

      <p className={style.stock}>
            {stock}

         </p>

 </p >

         <button className={style.boton}>
          🛒Comprar
         </button>


   
    </div>

        
    
    </article>


   
)


}
export default TarjetaProducto;
