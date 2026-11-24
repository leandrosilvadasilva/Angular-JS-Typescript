//1. Fundamentos da Linguagem

//1.1 Variáveis (var, let, const)

//1.1.1 Crie uma variável nome com seu nome e imprima no console.

let nome = "Leandro"

console.log(nome)

//1.1.2 Crie uma constante PI = 3.14 e tente reatribuir para 3.15. O que acontece? Explique.

const PI = 3.14;
//const PI = 3.15;

// erro: constante não pode ser reatribuída

//1.1.3 Crie uma variável contador = 0, some 1 três vezes e imprima o resultado final.

let contador = 0;
contador = contador + 1;
contador += 1;
contador += 1;

console.log(contador)


//1.1.5 O código abaixo dá erro? Por quê?

const gatinhos = {nome: "Tobias"};
gatinhos.nome = "Feet";
console.log(gatinhos.nome)


const pessoa = { nome: "Ana" };
pessoa.nome = "Maria";
console.log(pessoa.nome);
/* 



1.1.4 Qual a diferença entre let e const? Dê um exemplo de quando usar cada um.

1.1.5 O código abaixo dá erro? Por quê?

js
const pessoa = { nome: "Ana" };
pessoa.nome = "Maria";
console.log(pessoa.nome);
<details> <summary>Respostas</summary>
1.1.1 const nome = "Seu Nome"; console.log(nome);

1.1.2 Dá erro: TypeError: Assignment to constant variable. Constantes não podem ser reatribuídas.

1.1.3

js
let contador = 0;
contador += 1;
contador += 1;
contador += 1;
console.log(contador); // 3
1.1.4 let permite reatribuição, const não. Use const por padrão; let só quando o valor precisar mudar (contadores, acumuladores).

1.1.5 Não dá erro. const impede reatribuir a variável, mas o conteúdo interno de um objeto pode ser alterado.

</details>

*/
/*1.2 Tipos de Dados Primitivos
Teoria rápida: string, number, boolean, null, undefined, symbol, bigint.

Exercícios:*/

//1.2.1 Crie uma variável para cada tipo primitivo e use typeof para imprimir o tipo de cada uma.

let numero = 1;
let string = "Casa";
let boolean = false;
let nulo = null;
let indefinido = undefined;
let simbolo = Symbol("id1");
let numeroGrande = 2n;


console.log(typeof numero);
console.log(typeof string);
console.log(typeof boolean);
console.log(typeof nulo);
console.log(typeof indefinido);
console.log(typeof simbolo);
console.log(typeof numeroGrande);

let semValor;
console.log("sem valor:  ", semValor , "  " , typeof semValor)


const aGato = []
console.log(typeof aGato)

function teste(){}
console.log(typeof teste)
/*



1.2.2 Qual a diferença entre null e undefined?

1.2.3 O que typeof null retorna? Isso é considerado um bug do JS?

1.2.4 Crie uma variável sem atribuir valor. Qual seu tipo e valor?

1.2.5 typeof de um array retorna o quê? E de uma função?
*/
/*
1.3 Conversão de Tipos (Coerção)
Teoria rápida:

Implícita: o JS faz sozinho ("5" + 1 === "51")

Explícita: você força (Number("5"))
*/

//Exercícios:

//Qual o resultado?


console.log("5" + 1);
console.log("5" - 1);
console.log("5" * "2");
console.log(true + 1);

const num = "123.2";
console.log(Number(num))
console.log(parseInt(num))

const nu = 12.9;
console.log(parseFloat("15.8"));
console.log(parseInt("15.8"));

console.log(Boolean(""));
console.log(Boolean("abc"));
console.log(Boolean(0));
console.log(Boolean(1));

//Lista de FALSY em js:
/*
false
0
-0
0n        // BigInt zero
""        // string vazia
null
undefined
NaN

***  Todo o resto é true

*/


//1.3.5 Converta o número 42 para string de duas formas diferentes.
let num42 = 42;
let str = String(num42);

console.log (str)
console.log(typeof str)

let num52 = 52;
let stri = num52.toString();

console.log(stri);
console.log(typeof stri)

let num62 = 62;
let strin = `${num62}`;

console.log(strin);
console.log(typeof strin)


/*
1.3.2 Converta a string "123" para número usando Number() e parseInt(). Qual a diferença entre eles?

1.3.3 Qual a diferença entre parseInt("12.9") e parseFloat("12.9")?

1.3.4 O que Boolean(""), Boolean("abc"), Boolean(0) e Boolean(1) retornam?

1.3.5 Converta o número 42 para string de duas formas diferentes.


*/
/** OPERADORE
 * 
 * 
 * Calcule o resto da divisão de 17 por 5.
 */

let resto = 17 % 5;
console.log(resto)
let num1 = 1;
let num2 = 5;

function calculaResto(num1, num2){

    const resultado = num1 % num2;
    if(resultado % 2 === 0){
        return `O resultado é par e o resto é: ${resultado}` 
    }else{
        return `O resultado é impar e o resto é: ${resultado}`
    }


}

console.log(calculaResto(num1, num2))

//Qual o resultado de 2 ** 3? E de 10 % 3?

let num12 = 2;
let num23 = 3;


function qualResultado(num12, num23){

    let resultado;
    return resultado = num12 **  num23;
}

console.log(qualResultado(num12, num23));

let n1 = 10;
let n2 = 3;

console.log(n1 % n2)

//O que retorna?
console.log(5 == "5");
console.log(5 === "5");
console.log(null == undefined);
console.log(null === undefined);

//Use o operador ternário para verificar se uma idade é maior ou igual a 18 e imprimir "Maior" ou "Menor".

let idade = 19;
let maiorIdade = idade >= 18 ? "Maior" : "Menor";

console.log(maiorIdade);

console.log(Boolean(0))
console.log(Boolean("0"))
console.log(Boolean(""))
console.log(Boolean([]))
console.log(Boolean({}))
console.log(Boolean(null))
console.log(Boolean(undefined))
console.log(Boolean(NaN))
console.log(Boolean(false))
console.log(Boolean(-1))

if ([]) console.log("array é truthy");
if ({}) console.log("objeto é truthy");


//Escreva uma condição que verifica se uma string não está vazia.

let strngVaziaNao = " ";

function verificaVazia(str){
    if(str){
        console.log("não está vazia");
    }else {
        console.log("está vazia");
    }
}

verificaVazia(strngVaziaNao);
verificaVazia("Qualquer coisa")