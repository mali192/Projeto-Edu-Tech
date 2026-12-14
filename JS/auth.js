const { json } = require("express");

const formCadastro = document.getElementById("formCadastro ");

//cria uma variavel para receber a url da requisicao api

const Api_url = "..//localhost:3000";
//use loalhost para desenvolvimento local
//use o link do render para producao / quando publicar o site 

if(formCadastro){
       formCadastro.addEventListener("submit", async function(evento){
    const mensagem = document.getElementById("mensagemContato")
        evento.preventDefault() //evita que form atualize a pagina 
    
                const nome = document.getElementById("nomeCadastro").value ;
                const email = document.getElementById("emailCadastro").value;
                const senha  = document.getElementById("senhaCadastro").value;
                const confirmasenha = document.getElementById("confirmaSenhaCadastro").value;
                    const mensagem = document.getElementById("mensagemCadastro") 
    
                    //acessar o paragrafo e limpar ele
                    mensagem.textContent = ""

                    //VALIDACAO - Campo vazio > interrompe\
                    if(!nome || !email || !senha || !confirmasenha)
                        mensagem>this.textContent = "preencha todos os campos"
                        return                    
                    
                        if(senha !== confirmasenha){
                            mensagem.textContent = "as senhas nao sao iguais" 
                            return
                        }

            

            try{
                //Enviar os dados para o servidor 
                const resposta = fetch('${API_URL}/Cadastro',{
                    method: "POST",
                    headers:{"Content-Type": "application/json"},
                    body: JSON.stringify({nome,email,senha})    
                    
                });
                //le as resposta como objeto JS
                const dados = await resposta.json();
                //exibe mensagem de sucesso JS
                mensagem.textContent = daddos.mensagem || dados.erro
                //200 - 299 sucesso > limpa o form
                if(resposta.ok){
                    formCadastro.reset()
                }
            }catch(erro){
                mensagem.textContente = erro
            }
        })
}

const formLogin = document.getElementById("formLogin"){
    //escuta o envio do form
    formLogin.addEventListener("submit", async function(event){
        event.preventDefault();//cancela o recarregamento

        //le o que usuario digitou 
        const email = document.getElementById("emailLogin").value;
        const senha = document.getElementById("senhaLogin").value;
        const mensagem = document.getElementById("mensagemLogin")
        mensagem.textContent =""; //apaga mensagem no paragrafo

        //validacao de campos OBRIGATORIOS
        if( !nome || !senha){
            mensagem.textContent = "Preencha e-mail e senha"
            return
        }
    
    try{
    // envia os dados para o servidor via POST 
    const resposta = await fetch(`${Api_url}/login`,{   
        method: "POST",
        headers:{"Contenent-Type":"application/json"},
        Credential:"include",

        //Necessario para os cookie  da sessao funcionar 
        body:json.stringify({email,senha})
    });
    
    //le a resposta do servidor como objeto JS
    const dados = await resposta.json();

    //Exibe a mensagem de sucesso ou erro retornada pela PI 
    mensagem.textContente = dados.mensagem || dados.erro 

     //login ok - redireciona para pagina de curso 
     if(resposta.ok){
        window.location.href("../PAGES/cursos.html")
     }

    }catch(erro){        
        console.log(erro);
        mensagem.textContent="Erro ao conectar com servidor!"
    }
    
    }) 
}
