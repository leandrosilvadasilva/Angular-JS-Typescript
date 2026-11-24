const pessoa = {
    nome: "Ana",
    idade: 25,
    cidade: "São Paulo"
}

for(let chave in pessoa){
    console.log(chave)
}

const usuario = {
    nome: "João",
    idade: 33,
    cidade: "Joinvile"
}

for(let user in usuario){
    console.log(`${user}: ${usuario[user]}` )
}