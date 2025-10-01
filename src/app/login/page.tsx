"use client"
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
export default function SignupPage() {
    const [user, setUser]=React.useState({email: "", 
        password: "",
    
    });
    const [buttonDisabled,setButtonDisabled]=React.useState(false);
    const [loading,setLoading]=React.useState(false);
    const router = useRouter();
    const onLogin=async()=>{
        try{
             setLoading(true);
           const response=await axios.post("/api/users/login",user);
             console.log(response.data);
             toast.success("Login Success");
             router.push("/profile");
        }
        catch(error:any){
          console.log("Login failed",error.message);
          toast.error(error.message)
        }
        finally{
           setLoading(false);
        }
    }
    useEffect(()=>{
       if(user.email.length>0&&user.password.length>0){
        setButtonDisabled(false);
       }
       else {setButtonDisabled(true);}
    },[user]);
    return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-2xl font-bold text-center text-white">{loading?"processing":"Login"}</h1>
        <hr/>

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
        <button className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 " onClick={onLogin}>
          {buttonDisabled?"NoSignUp":"SignUp"};
        </button>
        <Link href="/signup" className="text-white">Visit Signup page please</Link>
       </div>
    )
}