import type { Task } from '../types/task';
import { TaskCard } from './TaskCard';
interface Props { tasks:Task[]; onToggle:(id:string)=>void; onDelete:(id:string)=>void; onEdit:(id:string,title:string)=>void }
export function TaskList({tasks,...handlers}:Props){
 if(!tasks.length)return <p className="empty">No tasks here. You're all caught up!</p>;
 return <ul>{tasks.map(task=><TaskCard key={task.id} task={task} {...handlers}/>)}</ul>;
}