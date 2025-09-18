let usuarios = [
  {id:1, nombre:"Ana"},
  {id:2, nombre:"Luis"}
];

let encontrado = usuarios.find(u => u.id === 2) || {};
console.log(encontrado);
