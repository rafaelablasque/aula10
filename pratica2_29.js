let num; 
let contador = 1;

for (let i = 1; i<=10; i++){
    num = parseInt(prompt("digite um numero:"))

    contador *= num
}
alert(`produto = ${contador}`)

