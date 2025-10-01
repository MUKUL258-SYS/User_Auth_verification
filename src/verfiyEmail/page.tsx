"use client"
import axios from "axios"
import Link from "next/link"
import React,{use, useEffect,useState} from "react"
export default function VerifyEmailPage(){
    const[token,setToken]=useState("");
    const[verified,setVerified]=useState(false);
    const[error,setError]=useState(false);
    const VerifyUserEmail=async()=>{
        try{
   await axios.post("/api/users/verifyemail",{token});
    setVerified(true);
        }
        catch(err:any){
         setError(true);

        }
    }
    useEffect(()=>{
           const urlToken=window.location.search.split("=")[1];
           setToken(urlToken||"");
    },[]);

    useEffect(()=>{
    if(token.length>0){
        VerifyUserEmail();
    }
    },[token]);
}