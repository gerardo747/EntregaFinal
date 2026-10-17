import Styles from "./Header.module.css"

function Header() {  
    return (  
        <header className={Styles.header }>  
            <h1 className={Styles.header }>Computers K62</h1>  
            

        <nav className={Styles.nav}>
            <a href="#" className={Styles.enlace }>Inicio</a>
             <a href="#" className={Styles.enlace  }>Productos</a>
             <a href="#" className={Styles.enlace }>Nosotros</a>
            <a href="#" className={Styles.enlace }>Contacto</a>
            <a href="#" className={Styles.boton }>🛒 Carrito</a>
        </nav>
        </header>  
    );  
}  
export default Header;


/* .nav{X
    display: dlex;
    align-items:center;
    gap: 25px;
}


.enlace{
    color: brown;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
} */

    // style={{ 
    //         backgroundColor: "#8DE2D6",
    //          padding: "10px",
    //           textAlign: "center",
    //            color: "white" 
    //         }
    //            }