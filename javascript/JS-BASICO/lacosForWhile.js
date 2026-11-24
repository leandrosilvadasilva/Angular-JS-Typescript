//Imprima os números de 1 a 10 usando for.

for(let num = 1; num <= 10; num++){
    console.log(`Número: ${num}`)
}

//Imprima os números pares de 0 a 20.

for(i = 0; i <= 20; i++){
    if(i % 2 === 0){
        console.log(`O número par é o: ${i}`)
    }
}

//Faça a tabuada do 7 (de 1 a 10).

const tabuada = 7;

for(i = 1; i <= 10; i++){
    const soma = tabuada * i;
    console.log(`Tabuada: ${tabuada} X ${i} = ${soma}`)
}

//Some todos os números de 1 a 100 e imprima o total.

let total = 0;
for(i = 1; i <= 100; i++){
    
    total += i;
    
}
console.log(total)

//Imprima a contagem regressiva de 10 até 1 usando while

for(i = 10; i >= 0; i--){
    console.log(i)
}