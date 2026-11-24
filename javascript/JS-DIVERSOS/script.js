let  nome = "Leandro";
console.log("Olá, " + nome + "! Bem-vindo ao JavaScript.");


let idade = 46;
console.log("Eu tenho " + idade + " anos.");

let eMaiorDeIdade = idade >= 18;
console.log("É maior de idade? " + eMaiorDeIdade);

let endereco = null;
console.log("Endereço: " + endereco);

console.log("Multiplicação", endereco * 2); // Isso resultará em NaN (Not a Number) porque endereco é null

let telefone;
console.log("Telefone: " + telefone); // Isso resultará em undefined porque telefone não foi inicializado 

console.log("Divisão", telefone / 2); // Isso resultará em NaN (Not a Number) porque telefone é undefined

if(telefone) {
    console.log("Telefone existe: ", telefone * 2);
}else {
    console.log("Telefone não existe: ", telefone);
}

for(var i = 0; i < 3; i++){
    //let nomeVar = "Leandro";
    var nomeVar = "Leandro";
    console.log("I dentro do for: ", i);
}

console.log(nomeVar);

let count = 0;
count++;
count++;
console.log("Count: ", count); // Isso resultará em um erro porque counta não está definido, o correto seria count

console.log("É igual? ", 1 == "1" ? "igual" : "diferente");


let idade2 = 20;

switch (idade2) {
    case 18:
        console.log("Você tem 18 anos.");
        break;
    case 22:
        console.log("Você tem 20 anos.");
        break;
    default:
        console.log("Idade não especificada.");
}

