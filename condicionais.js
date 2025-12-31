const idade = 18

if (idade >= 18) {

    console.log("É maior de idade")

} else {

    console.log("É menor de idade")

}


// Entre 9 e 10: Excelente
// Entre 7 e 8: Bom
// Entre 4 e 6: médio
// entre 0 e 3: Ruim

const notaDoAluno = 9

if (notaDoAluno < 0 || notaDoAluno > 10) {

    console.log("Nota inválida! Tente novamente!")

} else if (notaDoAluno <= 3) {
    
    console.log("Nota ruim")

} else if (notaDoAluno <= 6) {
    
    console.log("Nota média")

} else if (notaDoAluno <= 8) {

    console.log("Nota boa")

} else {

    console.log("Nota Excelente")

}






