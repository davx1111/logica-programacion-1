console.log("Dame 3 números y te diré cuál es el mayor, el de en medio y el menor");

let n1 = Number(prompt("Elige el primer número"));
let n2 = Number(prompt("Elige el segundo número"));
let n3 = Number(prompt("Elige el tercer número"));

// Guardar en un arreglo para ordenar
let numeros = [n1, n2, n3];

// Orden de menor a mayor
let menorMayor = [...numeros].sort((a, b) => a - b);

// Orden de mayor a menor
let mayorMenor = [...numeros].sort((a, b) => b - a);

// Imprimir ambos órdenes
console.log("Orden de menor a mayor:", menorMayor);
console.log("Orden de mayor a menor:", mayorMenor);

// Extraer menor, medio y mayor
let menor = menorMayor[0];
let medio = menorMayor[1];
let mayor = menorMayor[2];

console.log(`El número menor es: ${menor}`);
console.log(`El número de en medio es: ${medio}`);
console.log(`El número mayor es: ${mayor}`);

// Identificar números iguales
if (n1 === n2 && n2 === n3) {
    console.log("Los 3 números son iguales.");
} else {
    if (n1 === n2) console.log(`${n1} y ${n2} son iguales`);
    if (n1 === n3) console.log(`${n1} y ${n3} son iguales`);
    if (n2 === n3) console.log(`${n2} y ${n3} son iguales`);
}


