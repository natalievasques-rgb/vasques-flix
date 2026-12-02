function curtir(botao) {

    let contador = botao.querySelector("b");



    let quantidade = Number(contador.textContent);



    quantidade++;



    contador.textContent = quantidade;

}



function adicionarComentario() {

    let nome = document.getElementById("nome").value;
    let comentario = document.getElementById("comentario").value; if (nome.trim() === "" || comentario.trim() === "") { alert("Por favor, preencha seu nome e comentário!"); return; } let lista = document.getElementById("lista-comentarios"); let novoComentario = document.createElement("p");
    let titulo = document.createElement("strong"); titulo.textContent = nome + ": "; novoComentario.appendChild(titulo); novoComentario.appendChild(document.createTextNode(comentario)); lista.appendChild(novoComentario); document.getElementById("nome").value = ""; document.getElementById("comentario").value = "";
}