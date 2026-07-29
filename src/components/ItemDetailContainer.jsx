import React, { useEffect, useState } from 'react'
import { getOneProduct } from '../mock/data'
import ItemDetail from './ItemDetail'
import { useNavigate, useParams } from 'react-router-dom'
import LoadingComponent from './LoadingComponent'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../service/firebase'

const ItemDetailContainer = () => {
    const [detail, setDetail]=useState({})
    const [loader, setLoader]=useState(true)
    // const param = useParams()
    // console.log(param, 'param')
    const {id}= useParams()
    const navigate= useNavigate()
    //FIREBASE
     useEffect(()=> {
       const docRef= doc(db, "items", id)
        getDoc(docRef)
        .then((res)=> {
          if(res.data()){
            setDetail({id:res.id, ...res.data()})
          }else{
            navigate('/producto-inexistente')
          }
        })
        .catch((error)=> console.log(error))
        .finally(()=> setLoader(false))
    },[id])

    //PROMESA
    // useEffect(()=> {
    //     getOneProduct(id)
    //     .then((res)=> setDetail(res))
    //     .finally(()=> setLoader(false))
    // },[id])

  return (
    <>
       {loader ? <LoadingComponent text='Cargando detalle...'/> :  <ItemDetail detail={detail}/>}
    </>
  )
}

export default ItemDetailContainer