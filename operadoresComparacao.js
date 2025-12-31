const idadeVinny = "28"
const minhaIdade = 28
const idadeIrmao = 16
const maiorIdade = 18

//operador igualdade
const igual = idadeVinny == minhaIdade
console.log("Saõ iguais? ", igual)

//maior que 
const maior = idadeVinny > minhaIdade
console.log("É maior? ", maior)

//menor que 
const menor = idadeVinny < minhaIdade
console.log("É menor? ", menor)

// maior ou igual
const souMaiorDeIdade = minhaIdade >= maiorIdade
const irmaoMaiorDeIdade = idadeIrmao >= maiorIdade
console.log("É maior de idade? ", souMaiorDeIdade)
console.log("Meu irmão é maior de idade?", irmaoMaiorDeIdade) 

//comparação estrita
const comparacaoEstrita = minhaIdade === idadeVinny
console.log("São estritamente iguais? ", comparacaoEstrita)

const diferencaEstrita = minhaIdade !== idadeVinny
console.log("São estritamente diferentes? ", diferencaEstrita)