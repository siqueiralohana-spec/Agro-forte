// ALERTA DE BANNER
function mostrarMensagem() {
    alert("O Agro Forte une tecnologia, sustentabilidade e preservação ambiental para garantir alimentos e qualidade de vida no futuro!");
}

// CONTADOR DE ÁRVORES
let totalArvores = 0;
function contar() {
    totalArvores++;
    document.getElementById("numero").innerText = totalArvores;
}

// FORMULÁRIO DE CONTATO
const form = document.getElementById("formContato");
form.addEventListener("submit", function(event){
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.\n\nMensagem: ${mensagem}`);
    form.reset();
});