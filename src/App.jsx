//import del css
import './App.css'
import ItemCount from './components/ItemCount'
import ItemListContainer from './components/ItemListContainer'
// import + NOMBRE DEL COMPONENTE + FROM + DIRECCION DEL ARCHIVO
import Navbar from "./components/Navbar"

function App() {

console.log('APP')
  return (
    <>
    <Navbar/>
    <ItemListContainer greeting="Bienvenidos a mi App!"/>
    <ItemCount stock={10}/>
    </>
  )
}

export default App
