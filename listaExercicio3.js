// 1. Peça a idade da pessoa em uma variável. 
// Se for 18 ou mais, mostre "Pode comprar bebida alcoólica". 
// Caso contrário, mostre "Venda proibida para menores de 18 anos".

let idade = 102

if (idade < 0 || idade > 100) {
    console.log('Insira uma idade válida.')
} else if (idade >= 18) {
    console.log('Pode comprar bebida alcoólica.')
} else {
    console.log('Venda proibida para menores de 18 anos.')
}

//Validação (barra o erro).
//Regra de Negócio (verifica a idade).
//Padrão (o que sobra).


// 2. Crie uma variável horaAtual. Se estiver entre 6 e 12, mostre "Bom dia"; 
// entre 12 e 18, "Boa tarde"; caso contrário, "Boa noite".

let horaAtual = 12

if (horaAtual >= 6 && horaAtual < 12) {
    console.log('Bom dia xuxu!')
} else if (horaAtual >= 12 && horaAtual < 18) {
    console.log('Boa tarde xuxu!')
} else {
    console.log('Boa noite xuxu!')
}


// 3. Crie uma variável com um número qualquer. Mostre se ele é positivo, negativo ou igual a zero.

let numero = 0

if (numero < 0) {
    console.log('Número negativo!')
} else if (numero > 0) {
    console.log('Número positivo')
} else {
    console.log('Número é Zero')
}


// 4. Crie uma variável numero. Use o operador ternário para mostrar se ele é par ou ímpar.

let imparOuPar = 22

let resultado = (imparOuPar % 2 === 0) ? "Par" : "ímpar"

console.log(`O resultado do número é: ${resultado}`)


// 5. Crie uma variável nota entre 0 e 10. Use if/else if/else para retornar:
// A (9-10), B (8-9), C (6-7.9), D (4-5.9), E (0-3.9).

let nota = 12

if (nota < 0 || nota > 10) {
    console.log('Digite um número válido.')
} else if (nota >= 9) {
    console.log('A')
} else if (nota >= 8) {
    console.log('B')
} else if (nota >= 6) {
    console.log('C')
} else if (nota >= 4) {
    console.log('D')
} else {
    console.log('E')
}

//Isso se chama exclusão lógica:

//Se o código chegou na linha do 'A', eu já sei que não é maior que 10 (porque o primeiro if barrou).

//Se o código chegou na linha do 'B', eu já sei que não é maior ou igual a 9 (porque o if do 'A' teria pegado).

//Isso evita "buracos" na nota (por exemplo, no seu código original, 
//se a nota fosse 7.95, ele daria erro ou cairia no E, porque você limitou até 7.9).


// 6. Crie uma variável opcao com valores de 1 a 3. Use switch para mostrar: 
// 1 - "Cadastrar", 2 - "Listar", 3 - "Sair".

let opcao = 1

switch (opcao) {
    case 1:
        console.log('Cadasrtrar')
        break
    case 2:
        console.log('Listar')
        break
    case 3:
        console.log('Sair')
        break
    default:
        console.log('Opção inválida')
        break
}


// 7. Crie uma variável email. Se estiver vazia (""), mostre "Preencha o campo de e-mail". 
// Caso contrário, mostre "E-mail válido".

let email = 'jfrmdf'

let confirmacao = email === '' ? 'Preencha o campo de e-mail.' : 'E-mail válido.'

console.log(confirmacao)


// 8. Crie uma variável senha. Se tiver menos de 6 caracteres, mostre "Senha muito curta".
// Se tiver 6 ou mais, mostre "Senha válida".

let senha = 'abc12'

if (senha.length < 6) {
    console.log('Senha muito curta.')
} else {
    console.log('Senha válida.')
}


// 9. Crie duas variáveis: saldoDisponivel e valorCompra. 
// Se o saldo for suficiente, mostre "Compra aprovada". 
// Caso contrário, "Saldo insuficiente".

let saldoDisponivel = 33252435.50
const valorCompra = 234.50

if (saldoDisponivel >= valorCompra) {
    console.log('Compra aprovada.')
} else {
    console.log('Saldo insuficiente.')
}


// 10. Crie três variáveis: nome, email e idade. 
// Mostre "Formulário enviado com sucesso" 
// apenas se todos os campos estiverem preenchidos e a idade for maior que 0.

let nome = 'Juan'
let email1 = 'jfrmdf@gmail.com'
let idade1 = 28

if (nome !== '' && email1.includes('@') && idade1 > 0) {
    console.log('Formulário enviado com sucesso.')
} else {
    console.log('Termine de preencher o formulário corretamente.')
}