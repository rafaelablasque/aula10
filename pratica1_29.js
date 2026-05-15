let num;
let contador = 0;

for (let i = 1; i <= 5; i++){
    num = parseInt(prompt("digite um número:"))

    contador += num
}
alert(`soma: ${contador}, media: ${contador/5}`)

