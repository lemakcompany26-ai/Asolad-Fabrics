
import type {Product} from "./products";
export type CartItem=Product&{quantity:number};
const KEY="asolad_cart";
export function getCart():CartItem[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return[]}}
export function saveCart(items:CartItem[]){if(typeof window!=="undefined")localStorage.setItem(KEY,JSON.stringify(items))}
export function addToCart(product:Product,quantity=1){const items=getCart();const found=items.find(x=>x.id===product.id);if(found)found.quantity+=quantity;else items.push({...product,quantity});saveCart(items)}
export function updateQuantity(id:number,quantity:number){saveCart(getCart().map(x=>x.id===id?{...x,quantity}:x).filter(x=>x.quantity>0))}
export function removeFromCart(id:number){saveCart(getCart().filter(x=>x.id!==id))}
export function cartTotal(items=getCart()){return items.reduce((sum,x)=>sum+x.price*x.quantity,0)}
