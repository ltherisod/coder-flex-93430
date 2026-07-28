import React, { useEffect, useState } from 'react'
import { getProducts, productos } from '../mock/data'
import ItemList from './ItemList'
import { useParams } from 'react-router-dom'
import LoadingComponent from './LoadingComponent'
import { addDoc, collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../service/firebase'
const ItemListContainer = ({greeting}) => {
  const [data, setData]= useState([])
  const [loading, setLoading]= useState(false)
  const {type}= useParams()
console.log(type)


//FIREBASE
useEffect(()=>{
    setLoading(true)
    //1. CONECTAR CON NUESTRA COLECCION
    const prodCollection = type ? query(collection(db,"items"), where("category", "==", type)) : collection(db,"items")
    getDocs(prodCollection) //2.pedir los documentos
    .then((res)=> {
      // console.log(res.docs, 'sin tratar')
     const list = res.docs.map((doc)=> {
      return{
        id: doc.id,
        ...doc.data()
      }
     })
    //  console.log(list, 'tratado')
    setData(list)
    })//trato la promesa
    .catch((error)=> console.log(error))//atrapo el error
    .finally(()=> setLoading(false))
  },[type])


//PROMESA
  // useEffect(()=>{
  //   setLoading(true)
  //   //1. PEDIR DATOS
  //   getProducts()
  //   .then((res)=> {
  //     if(type){
  //       //filtro
  //       setData(res.filter((prod)=> prod.category === type))
  //     }else{
  //       //no filtro
  //       setData(res)
  //     }
  //   })//trato la promesa
  //   .catch((error)=> console.log(error))//atrapo el error
  //   .finally(()=> setLoading(false))
  // },[type])
   console.log(data, 'data')

      //despues la borro!!!!!! SUBIDA DINAMICA DESDE EL ARRAY DEL MOCK
    // const subirData = ()=> {
    //     console.log('Subiendo data...')
    //     const colSubir= collection(db, "items")
    //     productos.map((prod)=> addDoc(colSubir, prod))
    // }
  return (
    <div>
        {/* DESPUES LO BORRRO!!!!! */}
           {/* <button className="btn btn-danger" onClick={subirData}>SUBIR DATA</button> */}
      {
        loading 
        ? <LoadingComponent text={type ?'Cargando categoría...' : 'Cargando productos...'}/>
        :<>
        <h1>{greeting}</h1>
        <ItemList data={data}/>

      </>
      
      }
    </div>
  )
}

export default ItemListContainer