import { useState, type FormEvent } from 'react';
interface Props { onAdd:(title:string)=>void }
export function AddTaskForm({onAdd}:Props){
 const [title,setTitle]=useState('');
 function submit(e:FormEvent){e.preventDefault();if(!title.trim())return;onAdd(title.trim());setTitle('');}
 return <form onSubmit={submit}><input aria-label="New task" placeholder="What needs to be done?" value={title} onChange={e=>setTitle(e.target.value)}/><button disabled={!title.trim()}>+ Add task</button></form>;
}