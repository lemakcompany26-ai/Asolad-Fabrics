
"use client";
import Image from "next/image";
import Link from "next/link";
import {useState} from "react";
import {products,money} from "@/lib/products";
import {addToCart} from "@/lib/cart";

export default function Shop(){
const [category,setCategory]=useState("All");
const categories=["All",...Array.from(new Set(products.map(p=>p.category)))];
const items=category==="All"?products:products.filter(p=>p.category===category);
return <main className="container section">
<h1>Shop Our Collection</h1><p>Discover quality fabrics and stylish designs.</p>
<div style={{display:"flex",gap:10,flexWrap:"wrap",margin:"25px 0"}}>{categories.map(c=><button key={c} onClick={()=>setCategory(c)} style={{padding:"10px 18px",border:0,borderRadius:20,background:category===c?"#102b50":"white",color:category===c?"white":"#102b50"}}>{c}</button>)}</div>
<div className="products">{items.map(p=><article className="product" key={p.id}><Image src={p.image} alt={p.name} width={500} height={400} style={{width:"100%",height:250,objectFit:"cover"}}/><div className="productinfo"><h3>{p.name}</h3><p>{p.description}</p><b className="price">{money(p.price)}</b><button className="shopbtn" style={{width:"100%",border:0}} onClick={()=>{addToCart(p);alert("Added to cart!")}}>Add to Cart</button><Link className="shopbtn" href={`/product?id=${p.id}`}>View Details</Link></div></article>)}</div>
{items.length===0&&<p>No products in this category yet.</p>}
</main>;
}
