function prueba() {
  if (true) {
    var x = "soy var";         
    let y = "soy let";     
    const z = "soy const"; 

    console.log("Dentro del bloque:", x, y, z);
  }

  console.log("Fuera del bloque:");
  console.log(x);
}

prueba();
