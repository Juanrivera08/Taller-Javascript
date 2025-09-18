const Base = {
  tema: "oscuro",
  idioma: "es",
};

const Usuar = {
  ...Base,
  idioma: "en",     
  fuente: "Arial",  
};

console.log(Usuar);



function promedio(...numeros) {
  const suma = numeros.reduce((acum, num) => acum + num, 0);
  return numeros.length? suma / numeros.length : 0;
}

console.log(promedio(10, 20, 30)); 
console.log(promedio(5, 15));      
