
import { Link } from "react-router-dom";
import Styles from "./Header.module.css";
import { useCart } from "../../context/CartContext";

function Header() {

    const { getCartQuantity } = useCart();

    const totalItems = getCartQuantity();

    return (

        <header className={Styles.header}>

            <h1 className={Styles.header}>
                Computers K62
            </h1>

            <nav className={Styles.nav}>

                <Link to="/" className={Styles.enlace}>
                    Inicio
                </Link>

                <Link to="/productos" className={Styles.enlace}>
                    Productos
                </Link>

                <Link to="/nosotros" className={Styles.enlace}>
                    Nosotros
                </Link>

                <Link to="/gestion" className={Styles.enlace}>
                    Gestion de Productos
                </Link>

                <Link to="/" className={Styles.enlace}>
                    Login
                </Link>

                <Link to="/carrito" className={Styles.boton}>
                    🛒 Carrito
                    {totalItems > 0 && <span>{totalItems}</span>}
                </Link>

            </nav>

        </header>

    );
}

export default Header;
