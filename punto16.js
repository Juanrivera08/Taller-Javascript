let tareas = [];

function crearTarea(titulo){
  tareas.push({id:Date.now(),titulo,estado:"pendiente"});
}

function leerTareas(){
  return tareas;
}

function actualizarTarea(id,nuevoTitulo){
  let t = tareas.find(x=>x.id===id);
  if(t) t.titulo = nuevoTitulo;
}

function eliminarTarea(id){
  tareas = tareas.filter(x=>x.id!==id);
}
