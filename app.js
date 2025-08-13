let listaDeNumerosSorteados = [];
let numeroMaximo = 3;
let tentativas = 1;

let numeroSecreto = gerarNumeroAleatorio();
console.log('Número secreto gerado: ' + numeroSecreto);
// isso aqui executa a função novamente : console.log(gerarNumeroAleatorio());
// diferentemente do numeroSecreto que armazena o valor gerado quando a função
// foi executaeda pela primeira vez

exibirTextoNaTela('h1', 'Jogo do Número Secreto');
exibirTextoNaTela('p', `Escreva um número entre 1 e ${numeroMaximo} e clique em "Chutar"`);

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}// encontrar o elemento1 do HTML document.querySelector(elemento1)
 // .innerHTML modifica o conteúdo do elemento1 presente no HTML

function exibirMensageminicial(){
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela('p', `Escreva um número entre 1 e ${numeroMaximo} e clique em "Chutar"`);
}
exibirMensageminicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Você acertou!');
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto (${numeroSecreto}) com ${tentativas} ${palavraTentativas}`;
        exibirTextoNaTela('p', mensagemTentativas)
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {  
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {chute < numeroSecreto
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        tentativas++;
        Limparcampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroAleatorioEscolhido = parseInt(Math.random() * numeroMaximo + 1);
    let quantidadeDeElementosDaLista = listaDeNumerosSorteados.length;
    if (quantidadeDeElementosDaLista == numeroMaximo) {
        listaDeNumerosSorteados = []; // Limpa a lista se já tiver todos os números sorteados
        console.log('Lista foi limpa.');
        console.log(`Lista de números sorteados: ${listaDeNumerosSorteados}`);
    } 
    if (listaDeNumerosSorteados.includes(numeroAleatorioEscolhido)) {
        return gerarNumeroAleatorio(); // Chama a função novamente se o número já foi sorteado
    } else {
        listaDeNumerosSorteados.push(numeroAleatorioEscolhido); // Adiciona o número sorteado ao final da lista 
        console.log(`Número aleatorio sorteado: ${numeroAleatorioEscolhido}`);
        console.log(`Lista de números sorteados: ${listaDeNumerosSorteados}`);
        return numeroAleatorioEscolhido; // Retorna o número aleatório se ele não foi sorteado
}
}
function Limparcampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    Limparcampo();
    tentativas = 1;
    exibirMensageminicial();
    console.log(`Número secreto gerado: ${numeroSecreto}`);
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

