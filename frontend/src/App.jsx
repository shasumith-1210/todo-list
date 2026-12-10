import { useEffect, useMemo, useState } from 'react';
const API='/api/todos';
export default function App(){
 const [todos,setTodos]=useState([]),[title,setTitle]=useState(''),[filter,setFilter]=useState('all'),[error,setError]=useState('');
 async function load(){try{const r=await fetch(API);if(!r.ok)throw Error();setTodos(await r.json());setError('')}catch{setError('Cannot connect to backend. Check Docker containers.')}}
 useEffect(()=>{load()},[]);
 async function add(e){e.preventDefault();if(!title.trim())return;const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});if(!r.ok){const d=await r.json();setError(d.error||'Could not add task');return}setTitle('');load()}
 async function toggle(t){await fetch(`${API}/${t.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({completed:!t.completed})});load()}
 async function remove(id){await fetch(`${API}/${id}`,{method:'DELETE'});load()}
 const shown=useMemo(()=>todos.filter(t=>filter==='all'||(filter==='active'?!t.completed:t.completed)),[todos,filter]);
 const done=todos.filter(t=>t.completed).length;
 return <main className="page"><section className="card"><div className="eyebrow">STAY FOCUSED</div><h1>My To-Do List</h1><p className="sub">Small steps. Big progress.</p>
 <form onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="What needs to get done?" maxLength="200"/><button>Add task</button></form>{error&&<p className="error">{error}</p>}
 <div className="toolbar"><div className="filters">{['all','active','completed'].map(f=><button key={f} className={filter===f?'selected':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><span>{done}/{todos.length} completed</span></div>
 <ul>{shown.map(t=><li key={t.id} className={t.completed?'done':''}><label><input type="checkbox" checked={t.completed} onChange={()=>toggle(t)}/><span>{t.title}</span></label><button className="delete" onClick={()=>remove(t.id)}>×</button></li>)}{shown.length===0&&<li className="empty">Nothing here yet. Add your first task!</li>}</ul><footer>React · Flask · Prisma · SQLite</footer></section></main>
}
