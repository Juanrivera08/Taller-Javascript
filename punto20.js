let productos = [
  {id:1, nombre:"Mouse", precio:25},
  {id:2, nombre:"Teclado", precio:60}
];

let carrito = [];

function agregarAlCarrito(id){
  let prod = productos.find(p=>p.id===id);
  if(prod && !carrito.find(c=>c.id===id)){
    carrito.push(prod);
  }
}

function mostrarCarrito(){
  let total = carrito.reduce((sum,p)=>sum+p.precio,0);
  console.log("Carrito:",carrito);
  console.log("Total:",total);
}

// uso:
agregarAlCarrito(1);
agregarAlCarrito(2);
mostrarCarrito();
