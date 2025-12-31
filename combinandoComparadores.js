const idade = 19
const maiorIdade = 18
const possuiCNH = false 

const maiorDeIdade = idade >= maiorIdade

const podeDirigir = maiorDeIdade && possuiCNH //AND
console.log("Pode dirigir? ", podeDirigir)

const podeViajarSozinha = maiorDeIdade || possuiCNH // OR
console.log("Pode viajar sozinha? ", podeViajarSozinha)

const precisaAcompanhante = !maiorDeIdade //NOT
console.log("Precisa de acompanhante? ", precisaAcompanhante)

