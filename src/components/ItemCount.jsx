import React,{useState, useEffect} from 'react'

const ItemCount = ({stock}) => {
// const [variableDeEstado, funcionModificadora]=useState(valorInicial)
const [count, setCount]=useState(1)
const [comprar, setComprar]=useState(false)

 console.log('ITEMcOUNT')
const sumar = ()=> {
    if(count < stock){

        setCount(count + 1)
    }
}
const restar = ()=> {
    if(count > 0){

        setCount(count - 1)
    }
}

//ejemplo
const finalizarCompra = ()=> {
    setComprar(!comprar)
}

// useEffect(()=>{
//     //codigo y funciones que se ejecutan
// },[array de dependencias])

//CASO 1
//SIN EL ARRAY DE DEPENDENCIAS > SE EJECUTA SIEMPRE!!!
//USO: CAIS NUNCA/NUNCA

useEffect(()=>{
    console.log('ME EJECUTO SIEMPRE!!!')
})


//CASO 2
//CON EL ARRAY DE DEPENDENCIAS VACIO > SE EJECUTA UNA SOLA VEZ, CUANDO SE MONTA EL COMPONENTE
//USO: CASI SIEMPRE //APIS

useEffect(()=>{
    console.log('ME EJECUTO UNA SOLA VEZ!')
},[])

//CASO 
//CON EL ARRAY DE DEPENDENCIAS CON DATA> SE EJECUTA CUANDO SE MONTA EL COMPONENTE Y SIEMPRE QUE LO QUE ESCUCHA CAMBIE
//USO: CASI SIEMPRE

useEffect(()=>{
    console.log('ME EJECUTO CUANDO SE MONTA EL COMPONENTE Y SIEMPRE QUE LO QUE ESCUCHE CAMBIE!', comprar)
},[comprar])


  return (
    <div>
        <button className='btn btn-danger' onClick={restar} disabled={count === 0}>-</button>
        <span className='btn'>{count}</span>
        <button className='btn btn-success' onClick={sumar} disabled={count === stock}>+</button>
        <button className='btn btn-primary' onClick={finalizarCompra} disabled={count === 0 || stock === 0}>Comprar</button>
    </div>
  )
}

export default ItemCount