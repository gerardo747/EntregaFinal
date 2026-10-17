import './App.css';
import { Layout } from './componentes/Layout/Layout';
import TarjetaProducto from './componentes/TarjetaProducto/TarjetaProducto';


function App() {
  return (
    <Layout>
    <section className="bienvenida">


    <h2>
      Productos informaticos
    </h2>

    <p>
      Ofertas de la semana
    </p>


    </section>
    
    <section className="productos">
     
     <TarjetaProducto
      imagen={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOn2inoInO89P3fH0vTTK854pwA66pc02_0Hpk4kkdw&s=10"}
      nombre={"Computrosca"}
      precio={185000}
      stock={15}
      ></TarjetaProducto>

   <TarjetaProducto
      imagen={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOn2inoInO89P3fH0vTTK854pwA66pc02_0Hpk4kkdw&s=10"}
      nombre={"Computrosca"}
      precio={185000}
     stock={15}
      ></TarjetaProducto>
      
   <TarjetaProducto
      imagen={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOn2inoInO89P3fH0vTTK854pwA66pc02_0Hpk4kkdw&s=10"}
      nombre={"Computrosca"}
      precio={185000}
      stock={15}
      ></TarjetaProducto>




    </section>


    </Layout>
  );
}
export default App;