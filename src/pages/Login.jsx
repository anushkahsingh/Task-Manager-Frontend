
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login(){
  const card = useRef();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const nav = useNavigate();

  useEffect(()=>{
    gsap.from(card.current,{y:40,opacity:0,duration:1});
  },[]);

  const submit = async()=>{
    const r = await api.post("/auth/login",{email,password});
    localStorage.setItem("access",r.data.access);
    localStorage.setItem("refresh",r.data.refresh);
    nav("/dashboard");
  };

  return (
    <div className="center">
      <div ref={card} className="card">
        <h2>Login</h2>
        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <button onClick={submit}>Login</button>
        <p>No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}
