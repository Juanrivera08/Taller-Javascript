const productos = [
    { nombre: "Monitor", precio: 200},
    { nombre: "Teclado", precio: 60 },
    { nombre:   "Mouse", precio: 25 },
    { nombre: "Memoria", precio: 55 }
];

productos.sort((a, b) => a.precio - b.precio);

console.log(productos);
