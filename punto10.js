let productos2 = [
  {id:1,nombre:"Mouse"},
  {id:2,nombre:"Teclado"}
];

function getProducto(id){
  return new Promise((resolve,reject)=>{
    let prod = productos2.find(p=>p.id===id);
    if(prod){
      resolve(prod);
    }else{
      reject("Producto no encontrado");
    }
  });
}

getProducto(2).then(console.log).catch(console.error);
