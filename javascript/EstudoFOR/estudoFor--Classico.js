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


// ********* FOR CLÁSSICO ********* //
for(let i = 1; i <= 10; i++ ){
    console.log(i);
}

for (let i = 10; i >= 1; i--){
    console.log("Índice: " + i)
}

let soma = 0;

for(let i = 1; i <= 100; i++ ){
    soma = soma + i;
    
    console.log("Sequencia do soma: ", soma, "Sequencia do I: ", i)
}

console.log("Soma total: ", soma)

for(let i = 1; i <= 20; i++){
    if(i % 2 === 0){
        console.log(i)
    }

}

for(let i = 1; i <= 10; i++){
    const resultado  = 5 * i;
    console.log(`5 x ${i} = ${resultado}`);
}

const frutas = ['Maçã', 'Banana', 'Laranja', 'Uva']

for(i = 0; i < frutas.length; i++){
    console.log(`Índice ${i}: ${frutas[i]}`);
}

const numeros = [10, 20, 30, 40, 50];
let soma2 = 0;
for(let i = 0; i < numeros.length; i++){
    soma2 = soma2 + numeros[i]
}
 
console.log('Soma: ', soma2)

const maiorNumero = [5,12,8,25,3,19];
let maior = maiorNumero[0];

for(let i = 1; i < maiorNumero.length; i++){
    if(maiorNumero[i] > maior){
        maior = maiorNumero[i];
    }
}
console.log('Maior número: ', maior)

const numeros2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const numerosPares = []

for(let i = 0; i < numeros2.length; i++){
    if(numeros2[i] % 2 === 0){
        numerosPares.push(numeros2[i])
    }
}
console.log(numerosPares)

const frutas2 = ['maçã', 'banana'];
frutas2.push('laranja');
console.log(frutas2); // ['maçã', 'banana', 'laranja']

frutas2.push('uva', 'melão');
console.log(frutas2); // ['maçã', 'banana', 'laranja', 'uva', 'melão']

const original = ['A','B','C','D'];
const invertido = [];

for(let i = original.length -1; i >= 0; i--){
    invertido.push(original[i]);
}
console.log(`Array Original: ${original} e o Array invertido: ${invertido}` )


const texto = 'JavaScript é incrível';
let vogais = 0;

for(let i = 0; i < texto.length; i++){
    const letra = texto[i].toLowerCase();
    if(letra === 'a' || letra === 'e' || letra === 'i' || letra === 'o' || letra === 'u'){
        vogais++;
    }

}

console.log(`Número de vogais: ${vogais}`)

//Contando com as que tem aceto:


const texto2 = 'JavaScript é incrível';
let vogais2 = 0;


for(let i = 0; i < texto2.length; i++){
    const letra2 = texto2[i].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

    if('aeiou'.includes(letra2)){
        vogais2++;
    }
}
console.log(`Número total de vogais: ${vogais2}`);
    