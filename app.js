

function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let numeroInicial = parseInt(document.getElementById('de').value);
    let numeroFinal = parseInt(document.getElementById('ate').value); 
    let sorteados = [];

    if (numeroInicial >= numeroFinal) {
        alert('cagada');
        reiniciar();
        alterarStatusBotao ();
        return;
    }

    if (numeroFinal - numeroInicial >= quantidade) {
        for (let i = 0; i < quantidade; i++) {
            let numeroAleatorio = obterNumeroAleatorio(numeroInicial, numeroFinal);
                while (sorteados.includes(numeroAleatorio)) {
                    numeroAleatorio = obterNumeroAleatorio (numeroInicial, numeroFinal);
                }
            sorteados.push(numeroAleatorio);
        }

        let resultado = document.getElementById('resultado');
        resultado.innerHTML = (`<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`);
        alterarStatusBotao();
    } else {
        alert('Diminua a quantidade de números ou altere o valor inicial e final');
        reiniciar();
        alterarStatusBotao ();
    }
    
}

function obterNumeroAleatorio (min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function alterarStatusBotao () {
    let botao = document.getElementById('btn-reiniciar');
    if (botao.classList == 'container__botao-desabilitado') {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}

function reiniciar () {
    document.getElementById('quantidade').value='';
    document.getElementById('de').value='';
    document.getElementById('ate').value='';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarStatusBotao();
}
