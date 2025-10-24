/* Ejercicio 1
Declara una función que acepte una palabra como parámetro y la devuelva 
con todos sus caracteres en mayúsculas y separados por espacios. 
Ejemplo: Para "Ana" devolverá "A N A". */

function espacios(String) {
    // return String
    return String.toUpperCase().split('').join(' ')
}
console.log(espacios('camilo'))

/* Ejercicio 2
Declara una función que acepte un nombre como parámetro y devuelva el 
número de palabras que tiene el nombre. Ejemplo: Para "Antonio Alberto 
Jesús" devolverá 3. */

function numeroPalabras(nombre) {
    return nombre.split(' ').length
}
console.log(numeroPalabras('Antonio Jesús Peláez Pliego'))

/* Ejercicio 3:
Diseña un algoritmo que cuente las veces que aparece una determinada 
letra en una frase. */

function contar(frase, letra) {
    let fraseMin = frase.toLowerCase().split('')
    let letraMin = letra.toLowerCase()
    let arrayLetra = fraseMin.filter(function(letter){
        return letter === letraMin
    })
    return arrayLetra.length
    

//    let filtro = frase.toLowerCase().split('')
//    return.filter(function(letras){
//     // return letras = letra.toLowerCase()
//     return filtro
//    })
//    return filtro.length
}
console.log(contar('El perro de San Roque no tiene rabo porque Ramón Ramirez se lo ha cortado', 'r'))
console.log(contar('Ana', 'A'))
console.log(contar('PopppaP', 'p'))