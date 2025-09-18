async function getProductoAsync(id){
  try {
    const prod = productos2.find(p => p.id === id);
    if (!prod) throw "Producto no encontrado";
    return prod;
  } catch(err){
    console.error(err);
  }
}

(async ()=>{
  let p = await getProductoAsync(1);
  console.log(p);
})();
