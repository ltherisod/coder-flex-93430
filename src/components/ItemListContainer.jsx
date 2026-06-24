import React from 'react'
import DinamicComponent from '../examples/DinamicComponent'
import ComponentChildren from '../examples/ComponentWithChildren'
const ItemListContainer = ({greeting}) => {
    // const {greeting}=props
    // console.log(props)
  return (
    <div>
        <h1>{greeting}</h1>

        {/* <DinamicComponent 
        title='This is fine' 
        description='sarasa sarasa sarasa' 
        btnText='Comprar'
        img='https://i.postimg.cc/9MqqkQP9/whatdoyoumeme-Deco3.png' 
        buttonColor='warning'/>
        <DinamicComponent  
        title='Amsiedad'  
        description='sarasa sarasa sarasa x2' 
        btnText='Shop!'
        img='https://i.postimg.cc/B6DXgwsc/whatdoyoumeme-Deco1.png'
         buttonColor='success' />
        <DinamicComponent/>
        <ComponentChildren/>
        <ComponentChildren>Miren que linda la children</ComponentChildren>
        <ComponentChildren>
            <button>Hola!</button>
            <h2>Chau</h2>
        </ComponentChildren>
         <ComponentChildren>
           <DinamicComponent
           title='Children!'
           description='Miren que linda!'
           img='https://i.postimg.cc/Y2JPJ0TM/success.png'
           btnText='Yeah!'
           buttonColor='danger'
           />
        </ComponentChildren> */}
    </div>
  )
}

export default ItemListContainer