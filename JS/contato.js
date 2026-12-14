// Pega o formulario pelo id que colocamos no html
const form = document.getElementById("formContato")

// 2 - Fica "ouvindo" o momento em que o usuario clica em "Enviar"
form.addEventListener("submit", async function(event){
    // 3 - Impede que a pagina recarregue 
    // (comportamento padrao do form no  html)
    event.preventDefault();
    
    //4 - Le o que o usuario digitou  em cada campo 
    const nome = document.getElementById("nome").value; 
    const email = document.getElementById("email").value; 
    const mensagem = document.getElementById("mensagem").value;

    // 5 - Agrupa os dados em um objetos (como uma caixinha organizar)
    const novaMensagem = {nome, email, mensagem};
})

// 2 - Parte - Envio dos dados para o servidor e resposta
try{
     // 6 - Envia os dados para servidor usando FETCH
    const resposta = await fetch("http://localhost:3000/contato" {
    method : "Post", // Post = estamos enviado dados 
    eaders:{
        "Content-Type": "application/json" // Avisa que o formato e do tipo json 
    },
    body:json.stringify(novaMensagem) // converte o objeto para json        
 })
// 8 - mostra a resposta para o usuario
alert(dados)
console.log(dados)
//7 - le a resposta 
const dados = await resposta.tex()

// 9 - Limpa os campos do form apos envio
form.reset
}catch(erro){
    // 10 - Se algo deu errado, retorna mensagem de erro 
    console.log("Erro: ",erro);
};