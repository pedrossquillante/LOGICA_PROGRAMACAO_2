let amigosGlobal = [];

function adicionar() {
    let amigo = document.getElementById("nome-amigo");

    if (amigo.value == "") {
        alert("Informe o nome do amigo!");
        return;
    }

    if(amigosGlobal.includes(amigo.value)) {
        alert("Este amigo já existe!");
        return;
    }

    let lista = document.getElementById("lista-amigos");

    amigosGlobal.push(amigo.value);
    lista.textContent = amigosGlobal.join(", ");
    amigo.value = "";
}

function sortear() {
    if (amigosGlobal.length < 3) {
        alert("Adcione pelo menos 3 amigos!");
        return;
    }
    embaralha(amigosGlobal);
    let sorteio =  document.getElementById("lista-sorteio");

    for (let i = 0; i < amigosGlobal.length; i++) {
    if (i == amigosGlobal.length - 1) {
        sorteio.innerHTML = sorteio.innerHTML + amigosGlobal[i] + ' --> ' + amigosGlobal[0] + '<br>';
    } else {
        sorteio.innerHTML = sorteio.innerHTML + amigosGlobal[i] + ' --> ' + amigosGlobal[i + 1] + '<br>';
    }
}
}

function embaralha(amigos) {
    for (let indice = amigos.length; indice; indice--) {

        const numeroAleatorio = Math.random() * indice;
        const numeroAleatorioArrendondado = Math.floor(numeroAleatorio);

        [amigos[indice - 1], amigos[numeroAleatorioArrendondado]] = 
            [amigos[numeroAleatorioArrendondado], amigos[indice - 1]];
    }
}

function reiniciar() {
    amigosGlobal = [];
    document.getElementById("lista-amigos").innerHTML = "";
    document.getElementById("lista-sorteio").innerHTML = "";
}
