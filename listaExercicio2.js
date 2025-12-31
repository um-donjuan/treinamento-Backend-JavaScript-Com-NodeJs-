//1. Crie uma variável idade e verifique se a pessoa é maior de idade (18 anos ou mais).
// Mostre no console uma mensagem adequada.

const maiorIdade = 18
let idade = 16

if (idade >= maiorIdade) {

    console.log("Você é maior de idade!")

} else {

    console.log("Você é menor de idade!")

}


// 2. Crie duas variáveis com notas de um aluno.
// Calcule a média. Se for maior ou igual a 7, mostre "Aprovado". Caso contrário, mostre "Reprovado".

let primeiroBimestre = 8.5
let segundoBimestre = 7.4
const media = 7

const mediaAluno = (primeiroBimestre + segundoBimestre) / 2

if (mediaAluno >= media) {

    console.log(`Parabéns, você passou! Sua nota foi ${mediaAluno}`)

} else {

    console.log(`Sinto muito, você reprovou. Sua nota foi ${mediaAluno}`)

}


// 3. Crie uma variável valorCompra com 35.90 e valorPago com 50. 
// Calcule e mostre o troco a ser devolvido.

let valorCompra = 35.90
valorPago = 50

console.log(`Valor da compra: R$${valorCompra}.`)
console.log(`Valor recebido: R$${valorPago}.`)

const troco = valorPago - valorCompra

console.log(`Seu troco é de: R$${troco.toFixed(2)}.`) // .toFixed(2) Mostra com 2 casas decimais


// 4. Crie duas variáveis com senhas digitadas em momentos diferentes. 
// Verifique se são iguais usando operadores de comparação.

let primeiraSenha = "capsLock"
let segundaSenha = "capslock"

if (primeiraSenha === segundaSenha) {

    console.log("Senhas iguais")

} else {

    console.log("Senhas diferentes")

}


// 5. Considere totalAulas = 80 e faltas = 25. Calcule se as faltas ultrapassam 25% das aulas. 
// Mostre a conclusão no console.

const totalAulas = 80
let faltas = 25

const maximoDeFaltas = totalAulas * 0.25
const porcentagemDeFaltas = (faltas / totalAulas) * 100

if (faltas > maximoDeFaltas) {

    console.log(`Reprovado por faltas, com porcentagem de ${porcentagemDeFaltas.toFixed(0)}%.`)

} else {

    console.log(`Aprovado, com porcentagem de ${porcentagemDeFaltas.toFixed(0)}%.`)

}


// 6. Crie duas variáveis temLogin e temSenha. Use operadores lógicos para verificar se o usuário pode acessar o sistema.

let temLogin = true
let temSenha = true

if (temLogin && temSenha) {

    console.log(`O usuário pode acessar.`)

} else {

    console.log(`O usuário não pode acessar`)

}


// 7. Crie uma variável booleana chamada disponível. 
// Mostre seu valor negado no console, ou seja, se estiver disponível, exiba que não está, e vice-versa.

const disponivel = false

console.log(`Disponibilidade invertida: ${!disponivel}`)


// 8. Crie duas variáveis com números. Verifique se os dois são pares e se são iguais. Exiba a conclusão.

let numeroUm = 7
let numeroDois = 7 

const ambosPares = (numeroUm % 2 === 0) && (numeroDois % 2 === 0)

if (ambosPares && numeroUm === numeroDois) {

    console.log("Os números são pares e iguais.")

} else if (ambosPares && numeroUm !== numeroDois) {

    console.log("Os números são pares, porém não são iguais.")

} else if (!ambosPares && numeroUm === numeroDois) {

    console.log("Pelo menos um dos dois não é par, porém são iguais.")

} else {

    console.log("Pelo menos um dos dois não é par e não são iguais.")

}
 
//Legibilidade: Ao criar const ambosPares, você evitou repetir (numeroUm % 2 === 0 && numeroDois % 2 === 0) 
// três vezes dentro dos ifs. Isso deixa o código mais limpo.
//Segurança: O último else agora captura qualquer caso que sobre (ex: 7 e 8), sem risco de erro de sintaxe.


// 9. Calcule quanto é 15% de 120 usando operadores matemáticos. Mostre a frase: "15% de 120 é igual a X."

let total = 120

let porcentagem = total * 0.15

console.log(`15% de 120 é igual a ${porcentagem}`)


// 10. Escreva a expressão 2 + 3 * 5. Mostre o resultado e explique por que a multiplicação foi feita antes da soma.

let expressao = 2 + 3 * 5

console.log(`O resultado é ${expressao} pois o programa segue a lei da matemática de priorização de operações.`)

// Ordem

// Parênteses ( ) – Tudo que estiver entre parênteses é executado primeiro;
// Multiplicação * e Divisão /;
// Adição + e Subtração -;
// Operadores de comparação (>, <, >=, <=, ==, !=);
// Operadores lógicos:
// NÃO (!)
// E (&&)
// OU (||)