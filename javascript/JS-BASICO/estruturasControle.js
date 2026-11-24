//2.1.1 Verifique se um número é positivo, negativo ou zero.

let num = 6;

if(num > 0){
    console.log(`É positivo`)
}else if (num < 0) {
    console.log(`É negativo`)
} else {
    console.log(`É zero`)
}

//Verifique se um número é par ou ímpar.
// Ternário:
let numT = 7
console.log(numT % 2 === 0 ? "Par" : "Impar")


function verificaParImpar(num){
    if(num % 2 === 0){
        return `O número é par`
    } else{
        return `O número é impar`
    }
}
console.log(verificaParImpar(num))

//Dado três números, imprima o maior.

let num1 = 28;
let num2 = 45;
let num3 = 22;

if(num1 > num2){
    console.log(num1);
}else if(num2 > num3){
    console.log(num2)
}else{
    console.log(num3)
}

/*Dada uma nota (0–10), imprima o conceito:

9–10 → A

7–8.9 → B

5–6.9 → C

0–4.9 → D */

const nota = 9.99;

switch (true){

    case nota >= 9: console.log("A"); break;
    case nota >= 7: console.log("B"); break;
    case nota >= 5: console.log("C"); break;
    default: console.log("D")

}



const notaAluno = 4

if(notaAluno >= 7){
   console.log("aluno aprovado") 
}else if(notaAluno <= 7 && notaAluno >= 5){
    console.log("aluno em recuperação") 
}else{
    console.log("aluno reprovado")
}
