import React from 'react'
import { TiShoppingCart } from "react-icons/ti";
import Badge from 'react-bootstrap/Badge';
const CartWidgetRI = () => {
  return (
    <div>
        <TiShoppingCart fontSize={'1.4rem'} />
         <Badge pill bg="danger">5</Badge>
    </div>
  )
}

export default CartWidgetRI