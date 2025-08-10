const listaAmigos = document.getElementById('list-friends');
let listaVerificacao = [];
let listaIndiceSorteado = [];

function adicionarAmigo () {
    const amigo = document.querySelector('input').value;

    if(amigo == null || amigo.trim() == "") {
        alert('Nome não pode ser nulo');
        return;
    } 

    //Verificar duplicados
    for(let i=0; i < listaVerificacao.length; i++) {
        if(amigo == listaVerificacao[i]) {
            alert('Não podem ter dois amigos com o mesmo nome!');
            return; //Interrompe a função
        }
    }
        
    // Criar o elemento do nome
    let amigoLista = document.createElement("p");
    amigoLista.textContent = amigo;
    amigoLista.style.fontSize = "20px";

    // Criar o botão de remover
    let btnRemover = document.createElement("button");
    btnRemover.textContent = "X";
    btnRemover.style.cursor = "pointer";
    btnRemover.classList.add("btn-remover");

    // Evento para remover
    btnRemover.onclick = function() {
        listaAmigos.removeChild(amigoLista);
        listaVerificacao = listaVerificacao.filter(nome => nome !== amigo); // Remove do array
    };

    amigoLista.appendChild(btnRemover);
    listaAmigos.appendChild(amigoLista);

    listaVerificacao.push(amigo);

    document.querySelector('input').value = "";
}

function sortearAmigo(){
    if(listaVerificacao == 0) {
        alert('Adicione amigos na lista para sortear!');
        return;
    }

    // Esconde a lista de amigos
    const listaAmigosElement = document.getElementById("list-friends");
    listaAmigosElement.style.display = "none";

    const indiceSorteado = Math.floor(Math.random() * listaVerificacao.length);
    const amigoSorteado = listaVerificacao[indiceSorteado];
    
    // Remove o nome sorteado da lista
    listaVerificacao.splice(indiceSorteado, 1);

    // Mostra o resultado
    const resultadoElement = document.getElementById("resultado-sorteio");
    resultadoElement.textContent = `O amigo sorteado foi: ${amigoSorteado}!`;
    resultadoElement.style.display = "block";
}