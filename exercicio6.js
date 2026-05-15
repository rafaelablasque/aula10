let maior= 0;
let num;

for (let i=1; i<=5; i++){
    num = parseInt(prompt("digite um número:"));
    if(num>maior){
        maior = num
    }
}
prompt(`O maior numero é: ${maior}`);