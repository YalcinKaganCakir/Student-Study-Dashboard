"use strict";
const STORAGE_KEY = "studyboard.tasks.v1";
const $ = (id) => document.getElementById(id);
const form = $("task-form");
const list = $("task-list");
let tasks = loadTasks();

function loadTasks() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter(t => t && typeof t.id === "string" && typeof t.course === "string" && typeof t.title === "string" && /^\d{4}-\d{2}-\d{2}$/.test(t.due) && typeof t.done === "boolean");
  } catch { return []; }
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch { alert("Unable to save tasks. Please check browser storage settings."); }
}
function formatDate(iso) {
  const [y,m,d] = iso.split("-").map(Number);
  return new Date(y,m-1,d).toLocaleDateString("en-US", {month:"short",day:"numeric",year:"numeric"});
}
function todayISO() {
  const now = new Date();
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
}
function createTaskRow(item) {
  const li = document.createElement("li"); li.className = "task-item";
  const check = document.createElement("input"); check.type="checkbox"; check.className="check"; check.checked=item.done; check.setAttribute("aria-label",`Complete ${item.title}`);
  check.addEventListener("change", () => {item.done=check.checked; save(); render();});
  const body=document.createElement("div"); body.className="task-body"+(item.done?" done":"");
  const name=document.createElement("strong"); name.textContent=item.title;
  const meta=document.createElement("div"); meta.className="task-meta";
  const course=document.createElement("span"); course.className="pill"; course.textContent=item.course;
  const date=document.createElement("span"); date.textContent=`Due ${formatDate(item.due)}`;
  meta.append(course,date);
  if(!item.done && item.due<todayISO()){const overdue=document.createElement("span"); overdue.className="pill overdue";overdue.textContent="Overdue";meta.append(" ",overdue);}
  body.append(name,meta);
  const remove=document.createElement("button"); remove.type="button";remove.className="delete";remove.textContent="Delete";remove.setAttribute("aria-label",`Delete ${item.title}`);
  remove.addEventListener("click",()=>{tasks=tasks.filter(t=>t.id!==item.id);save();render();});
  li.append(check,body,remove);return li;
}
function render() {
  const done=tasks.filter(t=>t.done).length;
  $("total").textContent=tasks.length;
  $("pending").textContent=tasks.length-done;
  $("completed").textContent=done;
  $("progress").textContent=tasks.length?Math.round(100*done/tasks.length)+"%":"0%";
  const filter=$("filter").value;
  const filtered=tasks.filter(t=>filter==="all"||(filter==="done"?t.done:!t.done)).sort((a,b)=>a.due.localeCompare(b.due));
  list.replaceChildren(...filtered.map(createTaskRow));
  $("empty").hidden=filtered.length>0;
  $("empty").textContent=tasks.length?"No tasks match this filter.":"No tasks yet. Add one using the form.";
}
form.addEventListener("submit",event=>{
  event.preventDefault();
  const course=$("course").value.trim(),title=$("task").value.trim(),due=$("due").value;
  if(!course || !title || !/^\d{4}-\d{2}-\d{2}$/.test(due)) return;
  const id=typeof crypto!=="undefined" && typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
  tasks.push({id,course,title,due,done:false});save();form.reset();render();
});
$("filter").addEventListener("change",render);
$("today").textContent=new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
$("due").min=todayISO();
render();
