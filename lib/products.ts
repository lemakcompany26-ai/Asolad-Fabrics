
export type Product={id:number;name:string;price:number;image:string;description:string;category:string};
export const products:Product[]=[
{id:1,name:"Premium Corporate Uniform",price:45000,image:"/images/uniform.jpg",description:"Elegant and comfortable professional uniform.",category:"Uniforms"},
{id:2,name:"Luxury Fashion Collection",price:35000,image:"/images/uniform.jpg",description:"Quality fashion for stylish everyday dressing.",category:"Fashion"},
{id:3,name:"Classic Workwear",price:40000,image:"/images/uniform.jpg",description:"Professional clothing with premium finishing.",category:"Workwear"}
];
export const money=(amount:number)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(amount);
