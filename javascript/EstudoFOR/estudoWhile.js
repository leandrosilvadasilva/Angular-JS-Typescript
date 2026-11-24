// Enquanto for verdade execute

let i = 0;
while (i<10){

    console.log(i);
    i++;
}
// Quando precisa pelo menos entrar
// um vez no laço
/*
do{
    console.log(i);
    i++;
}while();*/

let a = 1;
while(a <= 10){
    console.log(a)
    a++;
}

// Contagem regressiva
let b = 10;
while(b >= 1){
    console.log(b);
    b--;
}
console.log("FIM")


let c = 1;
let soma = 0;

while(c <= 100){
    soma = soma + c;
    c++;
}
console.log(soma)

//Tabuada
let n = 7;
let d = 1;

while(d <= 10){
    total = d * n;
    console.log(`tabuada do 7: ${n} X ${d} = ${total}`)
    d++;
}

//Números pares

let e = 1;
while(e <= 20){
    if(e % 2 === 0 ){
        console.log(e);

    }
    e++;

}