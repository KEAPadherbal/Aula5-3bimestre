function aumentarFonte() {
    let corpo = document.querySelector('body');
    let estilo = window.getComputedStyle(corpo, null).getPropertyValue('font-size');
    let tamanho = parseFloat(estilo);
    corpo.style.fontSize = (tamanho + 1) + 'px';
}

function diminuirFonte() {
    let corpo = document.querySelector('body');
    let estilo = window.getComputedStyle(corpo, null).getPropertyValue('font-size');
    let tamanho = parseFloat(estilo);
    corpo.style.fontSize = (tamanho - 1) + 'px';
}

function alternarContraste() {
    document.body.classList.toggle('contraste');
    if (document.body.classList.contains('contraste')) {
        localStorage.setItem('contraste', 'ativo');
    } else {
        localStorage.removeItem('contraste');
    }
}

window.onload = function() {
    if (localStorage.getItem('contraste') === 'ativo') {
        document.body.classList.add('contraste');
    }
}
