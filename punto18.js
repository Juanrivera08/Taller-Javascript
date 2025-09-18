tareas.forEach((t,i)=>{
  let li = document.createElement("li");
  li.textContent = t;
  let btn = document.createElement("button");
  btn.textContent = "Eliminar";
  btn.onclick = ()=> {
    li.remove();
  };
  li.appendChild(btn);
  ul.appendChild(li);
});
