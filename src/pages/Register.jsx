
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const card = useRef();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("member");
  const nav = useNavigate();

  useEffect(()=>{
    gsap.from(card.current,{scale:0.9,opacity:0,duration:0.8});
  },[]);

  const submit = async()=>{
    await api.post("/auth/register",{email,password,role});
    nav("/");
  };

  return (
    <div className="center">
      <div ref={card} className="card">
        <h2>Register</h2>
        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <select onChange={e=>setRole(e.target.value)}>
          <option value="member">Member</option>
          <option value="admin">Admin</option>
        </select>
        <button onClick={submit}>Create Account</button>
      </div>
    </div>
  );
}
