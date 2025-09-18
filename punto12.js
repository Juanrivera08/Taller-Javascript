let posts = [
  {id:1, titulo:"Primer post"},
  {id:2, titulo:"Segundo post"}
];

function obtenerPosts(){
  return new Promise(res => setTimeout(()=>res(posts),500));
}

function obtenerPostPorId(id){
  return new Promise((res,rej)=>{
    let p = posts.find(x=>x.id===id);
    setTimeout(()=>p?res(p):rej("No existe"),500);
  });
}

function agregarPost(nuevo){
  return new Promise(res=>{
    posts.push(nuevo);
    setTimeout(()=>res(posts),500);
  });
}

// uso:
obtenerPosts().then(console.log);
obtenerPostPorId(1).then(console.log).catch(console.error);
agregarPost({id:3,titulo:"Nuevo post"}).then(console.log);
