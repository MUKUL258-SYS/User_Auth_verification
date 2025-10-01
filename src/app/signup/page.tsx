"use client"
import Link from "next/link";
import React, { useEffect } from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { error } from "console";
export default function SignupPage() {
    const router = useRouter();
    const [user, setUser]=React.useState({email: "", 
        password: "",
        username:"",
    
    });
    //const router = useRouter();
    const [buttonDisabled,setButtonDisabled]=React.useState(false);
    const [loading , setLoading]=React.useState(false);
 
    const onSignup=async()=>{
     try{
        // const [loading , setLoading]=React.useState(false);
        setLoading(true);
     const response = await axios.post("/api/users/signup",user);
       console.log("Sigup success",response.data);
       router.push("/login");
     }
     catch(error:any){
        console.log("Signup failed", error.message);
         toast.error(error.message)
     }
     finally{
        setLoading(false);
     }
    } 
    useEffect(()=>{
        if(user.email.length>0&&user.password.length>0&&user.username.length>0){
            setButtonDisabled(false);
        }
        else {setButtonDisabled(true);
        }
    },[user]);
    return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-2xl font-bold text-center text-white">{loading?"Processing":"Signup"}</h1>
        <hr/>
        <label htmlFor="username" className="text-white"></label>
        <input
        className="p-1 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        type="text"
        placeholder="Username"
        value={user.username}
        onChange={(e)=>setUser({...user, username: e.target.value})}
        >
            </input>

        <label htmlFor="email" className="text-white"></label>
        <input
        className="p-1 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        type="email"
        placeholder="Email"
        value={user.email}
        onChange={(e)=>setUser({...user, email: e.target.value})}
        >
        </input>
        <label htmlFor="password" className="text-white"></label>
        <input
        className="p-1 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        type="password"
        placeholder="Password"
        value={user.password}
        onChange={(e)=>setUser({...user, password: e.target.value})}
        >
        </input>
        <button className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 " onClick={onSignup}>
          {buttonDisabled?"No Signup":"Signup"}
        </button>
        <Link href="/login" className="text-white">Visit Login page please</Link>
       </div>
    )
}