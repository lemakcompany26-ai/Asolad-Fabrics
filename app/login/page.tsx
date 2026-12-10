
"use client";
import Link from "next/link";
import {useState} from "react";

export default function Login(){
const [error,setError]=useState("");
function submit(e:React.FormEvent<HTMLFormElement>){
e.preventDefault();const f=new FormData(e.currentTarget);
const users=JSON.parse(localStorage.getItem("asolad_users")||"[]");
const user=users.find((u:{email:string;password:string})=>u.email===f.get("email")&&u.password===f.get("password"));
if(!user){setError("Incorrect email or password.");return}
localStorage.setItem("asolad_user",JSON.stringify(user));window.location.href="/account";
}
return <main className="container section"><form onSubmit={submit} style={{maxWidth:430,margin:"auto",background:"white",padding:30,borderRadius:16}}><h1>Welcome Back</h1><p>Login to your ASOLAD account.</p>{error&&<p style={{color:"red"}}>{error}</p>}<label>Email<input name="email" type="email" required style={field}/></label><label>Password<input name="password" type="password" required style={field}/></label><button className="navbtn" style={{width:"100%",border:0}}>Login</button><p>New customer? <Link href="/register">Create account</Link></p></form></main>;
}
const field={display:"block",width:"100%",padding:12,margin:"8px 0 18px",border:"1px solid #ccd8e5",borderRadius:7} as const;
