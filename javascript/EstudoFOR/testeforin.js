const user = {
    name: 'Rodolfo',
    age: 33,
    street: "Rua dos Andradas"
}

//console.log(user['name'])



for(let key in user){

    console.log(`${key}: ${user[key]}`)
}