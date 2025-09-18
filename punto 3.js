function evaluarNumero(num) {
 return num===0? "Cero": num<0? "Negativo" : "Positivo";
}

console.log(evaluarNumero(-5));
console.log(evaluarNumero(0));  
console.log(evaluarNumero(7));