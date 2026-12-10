
"use client";
import Image from "next/image";
import Link from "next/link";
import {Suspense,useEffect,useState} from "react";
import {useSearchParams} from "next/navigation";
import {products,money} from "@/lib/products";
import {addToCart} from "@/lib/cart";

function Details(){
const params=useSearchParams();
const [qty,setQty]=useState(1);
const id=Number(params.get("id")||1);
const p=products.find(x=>x.id===id);
if(!p)return <div className="container section">Product not found. <Link href="/shop">Return to shop</Link></div>;
return <section className="container section" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:30}}>
<Image src={p.image} alt={p.name} width={600} height={600} style={{width:"100%",height:400,objectFit:"cover",borderRadius:16}}/>
<div><small>{p.category}</small><h1>{p.name}</h1><h2 className="price">{money(p.price)}</h2><p>{p.description}</p><p>Quality products from ASOLAD Fabrics and Style.</p><label>Quantity</label><div style={{display:"flex",gap:12,margin:"12px 0"}}><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b>{qty}</b><button onClick={()=>setQty(qty+1)}>+</button></div><button className="navbtn" onClick={()=>{addToCart(p,qty);alert("Added to cart!")}}>Add to Cart</button><p><Link href="/shop">← Continue Shopping</Link></p></div>
</section>;
}
export default function Product(){return <Suspense fallback={<main className="container section">Loading product...</main>}><Details/></Suspense>}
