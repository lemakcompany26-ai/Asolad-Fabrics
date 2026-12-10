
"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {CartItem,getCart,cartTotal,saveCart} from "@/lib/cart";
import {money} from "@/lib/products";

export default function Checkout(){
const [items,setItems]=useState<CartItem[]>([]);
const [message,setMessage]=useState("");
useEffect(()=>setItems(getCart()),[]);
function submit(e:React.FormEvent<HTMLFormElement>){
e.preventDefault();if(!items.length)return;
const form=new FormData(e.currentTarget);
const order={id:"ASO"+Date.now(),date:new Date().toISOString(),customer:Object.fromEntries(form),items,total:cartTotal(items),status:"Pending"};
const old=JSON.parse(localStorage.getItem("asolad_orders")||"[]");
localStorage.setItem("asolad_orders",JSON.stringify([order,...old]));
saveCart([]);setItems([]);setMessage("Order saved on this device. Payment confirmation will follow after backend integration.");
}
return <main className="container section"><h1>Checkout</h1>{message?<div className="feature"><h3>Order received</h3><p>{message}</p><Link href="/orders" className="navbtn">View Orders</Link></div>:items.length===0?<p>Your cart is empty. <Link href="/shop">Shop now</Link></p>:<form onSubmit={submit} style={{background:"white",padding:25,borderRadius:15,maxWidth:650}}>
<h3>Delivery Information</h3>{[["name","Full name"],["email","Email address"],["phone","Phone number"],["address","Delivery address"],["city","City"],["state","State"]].map(([n,l])=><label key={n} style={{display:"block",marginBottom:14}}>{l}<input name={n} required type={n==="email"?"email":"text"} style={{display:"block",width:"100%",padding:12,marginTop:5,border:"1px solid #ccd8e5",borderRadius:7}}/></label>)}
<label>Payment Method<select name="payment" style={{display:"block",width:"100%",padding:12,margin:"8px 0 18px"}}><option>Bank Transfer</option><option>Payment on Delivery</option></select></label>
<h3>Order Total: {money(cartTotal(items))}</h3><button className="navbtn" type="submit">Place Order</button>
</form>}</main>;
}
