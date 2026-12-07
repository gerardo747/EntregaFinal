
import TarjetaEquipo from "../TarjetaEquipo/TarjetaEquipo";
import Styles from "./EquipoList.module.css";

function EquipoList({ equipo }) {
    return (
        <div className={Styles.contenedorEquipo}>
            {equipo.map((integrante) => (
                <TarjetaEquipo
                    key={integrante.id}
                    {...integrante}
                />
            ))}
        </div>
    );
}

export default EquipoList;