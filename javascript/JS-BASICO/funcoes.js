const number = 200

console.log(number)

function digaMeuNome(){
    console.log("Leandro Silva")
}

digaMeuNome()


const nome = 'João'

function digaQUalquerNome(nome){

    console.log(nome)
}

digaQUalquerNome("Carla")
digaQUalquerNome("Aline")
digaQUalquerNome("Marcos")
digaQUalquerNome("Márcia")

function somaDois(num1, num2){

    const resultado = num1 + num2;
    console.log(resultado)
}

somaDois(2,6)
somaDois(80,20)


function soma(num1, num2){

    const resultado = num1 + num2;
    //console.log(resultado)


    return resultado
}

const resultadoDaSoma = soma(50,30)
console.log(resultadoDaSoma)

function estaEndividado( receita, gastos){

    if(receita > gastos){
        return "Está no azul"
    }else{
        return "Está no vermelho"
    }
}

const joao = estaEndividado(5000,3000)
const maria = estaEndividado(5000,7000)

console.log(maria)
console.log(joao)


//Arrow function

const digaNome = (nome) =>{
    console.log(nome)
}

digaNome("josé")