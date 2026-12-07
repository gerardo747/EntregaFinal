// import './App.css';

import { Layout } from "./componentes/Layout/Layout"

import ItemListContainer from './componentes/ItemListContainer/ItemsListContainers';
// import FormularioProducto from "../src/componentes/FormularioProducto/FormularioProducto"

// import Footer from './componentes/Footer/Footer';
import FormularioContainer from './componentes/FormularioContainer/FormularioContainer';

import { Routes, Route } from 'react-router-dom';
import EquipoContainer from "./componentes/EquipoContainer/EquipoContainer";
import ItemDetalle from "./componentes/ItemDetalle/ItemDetalle";
import Cart from "./componentes/Cart/Cart";
 import Gestion from "./componentes/Gestion/Gestion";

function App() {

  return (

    // <Layout>

    //   <h1>Nuestros productos</h1>
    //   <ItemListContainer />

    //   <FormularioContainer />

    // </Layout>


//----------------------------------------------------------------

    <Routes>
     
     <Route path= '/'  element={<Layout/>} >  
  
 <Route
    path='/'
   
    element={<h1>Inicio</h1>} 
    
    />




     <Route
    path='/productos'
   
    element={<ItemListContainer/>} 
    
    />
    <Route
    path='/nosotros'
    element={<EquipoContainer/>}
    
    />
     <Route
    path='/gestion'
    element={<Gestion/>}
    
    />

    <Route path ="*" element={<h1>No es por ahi... selecciona algun link de arriba.</h1>} />



     <Route    path ='/productos/:id' element={<ItemDetalle/>} />
    
     <Route
       path = '/carrito'
       element ={<Cart/>} />
    
  </Route>
     
    </Routes>);


}

export default App;

