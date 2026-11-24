/*1️⃣ for (clássico)
    ↓
2️⃣ for...of (mais moderno e legível)
    ↓
3️⃣ forEach (método de array)
    ↓
4️⃣ for...in (para objetos - por completude)
    ↓
5️⃣ map, filter, reduce (funcional - opcional mas recomendado)
*/


// ********* for...of (mais moderno e legível) ********* //
/*
Por que estudar agora?

✅ Mais legível - foca no valor, não no índice

✅ Menos erros - não tem problema de off-by-one

✅ Funciona com iteráveis - arrays, strings, Map, Set, etc.

✅ É o "for" que você usará 80% das vezes
*/

const frutas = ['mação','banana','laranja','uva',]
/* ** clássico * *
for(let i = 0; i < frutas.length; i++){
    console.log(`fruta: ${frutas[i]}`)
}*/

for(const fruta of frutas ){
    console.log(`fruta : ${fruta}`)
}

//com método entries
for(const [indice, fruta] of frutas.entries()){
    console.log(`fruta ${indice + 1}: ${fruta}`)
}

const numeros = [10, 20, 30, 40, 50];

for(const numero of numeros){
    console.log(`Sequencia de números: ${numero}`);
}

// Somar todos os valores de um array

const valores = [ 5, 10, 15,20 ];
let soma = 0;

for(const valor of valores){

    soma = soma + valor;
}
console.log(`A soma dos valores é: ${soma}`)

// Percorrer uma string (caractere por caractere)

const palavra = "JavaScript";

for(const letra of palavra){
    console.log(letra);
}

//Encontrar o maior número

const numeros2 = [3, 8, 1, 15, 7];
let maior = numeros2[0];

for(const n of numeros2){
    if(n > maior){
        maior = n;
    }
}
console.log(`Maior número da lista: ${maior}`)

//Contar quantos números pares existem

const numerosTodos = [2, 5, 8, 11, 14, 17];
let pares = 0;

for(const n of numerosTodos){
    if(n % 2 === 0){
        pares++;
    }    
}
console.log(`Número de pares da lista: ${pares}`);

//Criar um novo array com valores dobrados

const arrayOriginal = [1, 2, 3, 4];
const arrayDobrado = [];

for(const n of arrayOriginal){
    arrayDobrado.push(n * 2);
}
console.log(`Array Original: ${arrayOriginal}`);
console.log(`Array Dobrado: ${arrayDobrado}`)

//  Iterar um array de objetos

const pessoas = [
    {nome: "Ana", idade: '25'},
    {nome: "Bruno", idade: '30'},
    {nome: "Carla", idade: '22'}
];

for(const pessoa of pessoas){
    console.log(`${pessoa.nome} tem ${pessoa.idade}`)
}

//Filtrar apenas nomes que começam com "A"

const nomes = ["Ana", "Bruno", "Alice", "Carlos", "Amanda", "adolfo"];
const comA = [];

for(const nome of nomes){
    if(nome.toLocaleLowerCase().startsWith("a")){
        comA.push(nome)
    }
}
console.log(comA)

//Usar break para parar o loop

const numeros3 = [1,2,3,4,5,6,7];

for(const numero of numeros3){
    if(numero === 4){
        console.log("Encontrei o número 4!")
        break;
    }
    console.log(numero)
}

//Usar continue para pular valores

const numeros4 = [1,2,3,4,5,6,7]

for(const n of numeros4){
    if(n % 2 === 0){
        continue;
    }
    console.log(n)
}