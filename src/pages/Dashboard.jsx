
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import api from "../services/api";

export default function Dashboard(){
  const title = useRef();
  const [tasks,setTasks] = useState([]);
  const [titleText,setTitleText] = useState("");
  const teamId = localStorage.getItem("teamId");

  useEffect(()=>{
    gsap.from(title.current,{y:-20,opacity:0});
    if(teamId) load();
  },[]);

  const load = async()=>{
    const r = await api.get(`/tasks/${teamId}`);
    setTasks(r.data);
  };

  const createTask = async()=>{
    await api.post("/tasks",{title:titleText,team:teamId});
    setTitleText("");
    load();
  };

  return (
    <div style={{padding:40}}>
      <h1 ref={title}>Dashboard</h1>
      <input placeholder="Task title" value={titleText} onChange={e=>setTitleText(e.target.value)} />
      <button onClick={createTask}>Add Task</button>
      {tasks.map(t=>(
        <div key={t._id} className="task">{t.title} ({t.status})</div>
      ))}
    </div>
  );
}
