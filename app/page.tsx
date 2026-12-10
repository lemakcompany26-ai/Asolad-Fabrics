
import Image from "next/image";
import Link from "next/link";
import {ShoppingBag,Truck,ShieldCheck,Star} from "lucide-react";
import {products,money} from "@/lib/products";

export default function Home(){
return <>
<div className="topbar">ASOLAD FABRICS AND STYLE | Quality Fashion • Fast Order Response</div>
<header className="header"><div className="container nav">
<Link href="/" className="brand">ASOLAD<small>FABRICS AND STYLE</small></Link>
<nav className="navlinks"><Link href="/">Home</Link><Link href="/shop">Shop</Link><Link href="/account">Account</Link><Link href="/cart">Cart</Link></nav>
<Link href="/shop" className="navbtn"><ShoppingBag size={15} style={{display:"inline",marginRight:5}}/> Shop Now</Link>
</div></header>
<main>
<section className="container hero">
<Link href="/shop"><Image src="/images/december-promo.png" alt="ASOLAD December special offers and free delivery promotion" width={1200} height={1200} priority className="promo" style={{height:"auto"}}/></Link>
</section>
<section className="container section">
<div className="sectionhead"><h2>Welcome to ASOLAD</h2><p>Dress Better, Live Stylish.</p></div>
<div className="features">
<div className="feature"><Star color="#d4a52b" size={28}/><b>Premium Quality</b><span>Carefully selected fashion and fabrics.</span></div>
<div className="feature"><Truck color="#d4a52b" size={28}/><b>Fast Delivery</b><span>Convenient delivery for your orders.</span></div>
<div className="feature"><ShieldCheck color="#d4a52b" size={28}/><b>Trusted Shopping</b><span>Shop confidently with ASOLAD.</span></div>
</div>
</section>
<section className="container section" id="products">
<div className="sectionhead"><h2>Featured Collection</h2><p>Discover quality, comfort and beautiful designs.</p></div>
<div className="products">{products.map(p=><article className="product" key={p.id}>
<Image src={p.image} alt={p.name} width={500} height={500} style={{width:"100%",height:280,objectFit:"cover"}}/>
<div className="productinfo"><h3>{p.name}</h3><p>{p.description}</p><div className="price">{money(p.price)}</div><Link href={`/product?id=${p.id}`} className="shopbtn">View Product</Link></div>
</article>)}</div>
<div style={{textAlign:"center",marginTop:25}}><Link href="/shop" className="navbtn">Explore All Products</Link></div>
</section>
</main>
<footer className="footer"><div className="container footergrid">
<div><div className="brand">ASOLAD</div><p>FABRICS AND STYLE</p><p>Dress Better, Live Stylish. Quality fabrics, stylish designs and professional service.</p></div>
<div><b>Quick Links</b><p><Link href="/shop">Shop</Link><br/><Link href="/account">My Account</Link><br/><Link href="/cart">Shopping Cart</Link></p></div>
<div><b>Customer Service</b><p>Quality Fashion<br/>Fast Order Response<br/>Nigeria</p></div>
</div><div className="container" style={{borderTop:"1px solid #ffffff30",marginTop:25,paddingTop:15,fontSize:12}}>© {new Date().getFullYear()} ASOLAD Fabrics and Style. All rights reserved.</div></footer>
</>;
}
