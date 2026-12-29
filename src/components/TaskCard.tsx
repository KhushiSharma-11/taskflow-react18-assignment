import { useState, type FormEvent } from 'react';
import type { Task } from '../types/task';
interface Props { task:Task; onToggle:(id:string)=>void; onDelete:(id:string)=>void; onEdit:(id:string,title:string)=>void }
export function TaskCard({task,onToggle,onDelete,onEdit}:Props){
 const [editing,setEditing]=useState(false); const [draft,setDraft]=useState(task.title);
 function save(e:FormEvent){e.preventDefault();if(!draft.trim())return;onEdit(task.id,draft.trim());setEditing(false);}
 return <li><input type="checkbox" aria-label={'Complete '+task.title} checked={task.done} onChange={()=>onToggle(task.id)}/>{editing?<form onSubmit={save}><input aria-label="Edit title" value={draft} onChange={e=>setDraft(e.target.value)}/><button>Save</button><button type="button" onClick={()=>setEditing(false)}>Cancel</button></form>:<span className={task.done?'done':''}>{task.title}</span>}<button aria-label="Edit task" onClick={()=>{setDraft(task.title);setEditing(!editing);}}>Edit</button><button className="delete" aria-label="Delete task" onClick={()=>onDelete(task.id)}>Delete</button></li>;
}