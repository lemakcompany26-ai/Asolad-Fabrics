
"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useState} from "react";
import {CartItem,getCart,updateQuantity,removeFromCart,cartTotal} from "@/lib/cart";
import {money} from "@/lib/products";

export default function Cart(){
const [items,setItems]=useState<CartItem[]>([]);
useEffect(()=>setItems(getCart()),[]);
const refresh=()=>setItems(getCart());
return <main className="container section"><h1>Shopping Cart</h1>
{items.length===0?<div className="feature"><h3>Your cart is empty</h3><Link href="/shop" className="navbtn">Start Shopping</Link></div>:<>
{items.map(x=><article key={x.id} className="product" style={{display:"flex",gap:15,padding:12,marginBottom:15,alignItems:"center"}}><Image src={x.image} alt={x.name} width={100} height={100} style={{width:100,height:100,objectFit:"cover",borderRadius:8}}/><div style={{flex:1}}><b>{x.name}</b><p>{money(x.price)}</p><button onClick={()=>{updateQuantity(x.id,x.quantity-1);refresh()}}>−</button> {x.quantity} <button onClick={()=>{updateQuantity(x.id,x.quantity+1);refresh()}}>+</button><button style={{marginLeft:12}} onClick={()=>{removeFromCart(x.id);refresh()}}>Remove</button></div></article>)}
<h2>Total: {money(cartTotal(items))}</h2><Link href="/checkout" className="navbtn">Proceed to Checkout</Link></>}
</main>;
}
