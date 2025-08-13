/*
Crie uma lista vazia, com o nome listaGenerica.
Crie uma lista de linguagens de programação chamada linguagensDeProgramacao
com os seguintes elementos: 'JavaScript','C','C++', 'Kotlin' e 'Python'.
Adicione à lista linguagensDeProgramacao os seguintes elementos: 'Java',
'Ruby' e 'GoLang'.
Crie uma lista com 3 nomes e exiba no console apenas o primeiro elemento.
Crie uma lista com 3 nomes e exiba no console apenas o segundo elemento.
Crie uma lista com 3 nomes e exiba no console apenas o último elemento.
*/

let listaGenerica = [];
let linguagensDeProgramação = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python']
linguagensDeProgramação.push('java','Ruby', 'Golang')
console.lohg(linguagensDeProgramação);
let nomes = ['1°n', '2°n', '3°n'];
console.log (nomes[0]);
console.log (nomes[1]);
console.log(nomes[2]);
console,log (nomes[nomes.length - 1]); // Exibe o último elemento da lista
