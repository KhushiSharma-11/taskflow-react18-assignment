import { useEffect } from 'react';
import { AddTaskForm } from '../../components/AddTaskForm';
import { TaskList } from '../../components/TaskList';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import type { Filter, Task } from '../../types/task';
export function TaskBoard(){
 const [tasks,setTasks]=useLocalStorage<Task[]>('tasks',[]);
 const [filter,setFilter]=useLocalStorage<Filter>('filter','all');
 const open=tasks.filter(t=>!t.done).length;
 const visible=tasks.filter(t=>filter==='all'||(filter==='active'?!t.done:t.done));
 useEffect(()=>{document.title=`${open} open tasks | TaskFlow`;},[open]);
 const add=(title:string)=>setTasks(prev=>[...prev,{id:crypto.randomUUID(),title,done:false}]);
 const toggle=(id:string)=>setTasks(prev=>prev.map(t=>t.id===id?{...t,done:!t.done}:t));
 const remove=(id:string)=>setTasks(prev=>prev.filter(t=>t.id!==id));
 const edit=(id:string,title:string)=>setTasks(prev=>prev.map(t=>t.id===id?{...t,title}:t));
 return <section className="board"><div className="heading"><div><h1>My tasks</h1><p>Organize your work, one task at a time.</p></div><div className="count"><strong>{open}</strong> open tasks</div></div><AddTaskForm onAdd={add}/><nav aria-label="Task filters">{(['all','active','done'] as const).map(f=><button key={f} className={filter===f?'selected':''} onClick={()=>setFilter(f)}>{f[0].toUpperCase()+f.slice(1)}</button>)}</nav><TaskList tasks={visible} onToggle={toggle} onDelete={remove} onEdit={edit}/><footer>{tasks.length} total · {tasks.length-open} completed</footer></section>;
}