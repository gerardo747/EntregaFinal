import Styles from "./TarjetaEquipo.module.css";

function TarjetaEquipo({ id, nombre, email, puesto, foto }) {
    return (
        <div className={Styles.tarjeta}>

            <img
                src={foto}
                alt={nombre}
                className={Styles.imagen}
            />

            <div className={Styles.contenido}>

                <h3 className={Styles.nombre}>
                    {nombre}
                </h3>

                <p className={Styles.puesto}>
                    {puesto}
                </p>

                <p className={Styles.email}>
                    Email: {email}
                </p>

            </div>

        </div>
    );
}

export default TarjetaEquipo;