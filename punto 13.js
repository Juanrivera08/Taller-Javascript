const obj = {
  nombre: "Juan",
  edad: 20,
  activo: true
};

localStorage.setItem("obj", JSON.stringify(obj));

const objJson = localStorage.getItem("obj");

const objRecuperado = JSON.parse(data);

console.log(objRecuperado);
