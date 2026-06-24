//ARRIBA DE LA DECLARACION DEL COMPONENTE HACEMOS LOS IMPORTS
//IMPORT CSS
import "../styles/Navbar.css"
//IMAGEN EN SRC
import logoShop from "../assets/logo-shop.png"
import CartWidget from "./CartWidget"

//DECLARACION DEL COMPONENTE:
const Navbar = ()=> {
   console.log('nAVBAR')
    return(
        <nav className="nav-container">
            {/* <a className='anchor-nav' href="">Coder Shop</a> */}
            {/* IMAGEN DENTRO DE PUBLIC */}
            {/* <img src='../favicon.svg' alt='logo'/> */}
            {/* IMAGEN DENTRO DE SRC */}
            <img src={logoShop} alt='logo' className="logo"/>
            <a className='anchor-nav' href="">Nuevos</a>
            <a className='anchor-nav' href="">Ofertas</a>
            <a className='anchor-nav' href="">Mas vendidos</a>
            <CartWidget/>
        </nav>
    )
}

export default Navbar