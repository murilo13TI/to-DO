var listaTarefas = []


function carregarInformacoes() {
    // Alterar numTarefas adicionando a quantidade
    // De tarefas que tem no listaTarefas
    var concluido = 0
    var naoConcluido = 0 

    listaTarefas.forEach(function(item){
        if (item.concluido === true) {
            concluido++ // concluido = concluido + 1
        } else {
            naoConcluido++
        }
    })
    
    // TRAZER O TOTAL DE TAREFAS NÃO CONCLUIDAS
    document.getElementById("numTarefas").innerHTML = naoConcluido

    // TRAZER O TOTAL DE TAREFAS CONCLUIDAS
    document.getElementById("numConcluidas").innerHTML = concluido


    // Verificar se tem item dentro da listaTarefas
    // Caso tenha remova o elemento com o id "semTarefas"
    // Caso não tenha remova o elemento o id "listaTarefas"
    if (listaTarefas.length === 0) {
        document.getElementById("semTarefas").style.display = "flex"
        document.getElementById("listaTarefas").style.display = "none"
    } else {
        document.getElementById("listaTarefas").style.display = "flex"
        document.getElementById("semTarefas").style.display = "none"
    }

    exibirListaTarefas()
}

// Executa a função
carregarInformacoes()

// Adicionar uma esculta no elemento do formula 
// Para quando enviar executar a ação de cadastrar
var formCadastro = document.getElementById("formCadastroTarefa")

formCadastro.addEventListener("submit", function(evento) {
    evento.preventDefault(); // BLOQUEA OS EVENTOS PADRÕES

    // Pegar os dados do formulario 
    var dadosForm = new FormData(this)
    var tarefa = dadosForm.get("tarefa")

    var existe = listaTarefas.some(function(item){
        return item.tarefa === tarefa;
    });

    if (existe) {
        alert("Tarefa já existe!");
        return;
    }

    var objSalva = {
        tarefa: tarefa,
        concluido: false
    }

    if (!tarefa || tarefa[0] === " ") {
            alert("Digite uma tarefa"); 
            return;  
    }


    // Adicionar na lista o que a pessoa digitou 
    listaTarefas.push(objSalva)

    console.log(listaTarefas)

    // Executar a função para atualizar os dados
    carregarInformacoes()

})


function exibirListaTarefas() {
    var html = document.getElementById("listaTarefas")
    html.innerHTML = ""

        listaTarefas.forEach(function(item) {
    html.innerHTML += `
        <div>
            <button onclick='concluirTarefa("${item.tarefa}")' title="Concluir Tarefa">
                <img src="./assets/css/img/${item.concluido ? 'CheckCircleFill.png' : 'adicionar.png'}" alt="Concluir" />
            </button>
            <p>${item.tarefa}</p>
            <button onclick='excluirTarefa("${item.tarefa}")' title="Excluir Tarefa">
                <img src="./assets/css/img/lixeira.png" alt="Icone Lixeira" />
            </button>
        </div>
    `;
})
    }

function concluirTarefa(tarefa) {
    listaTarefas.forEach(function(conteudo, index) {
        if(tarefa === conteudo.tarefa) {
            listaTarefas[index].concluido = true 
        }
    })
    carregarInformacoes()
}

function excluirTarefa(tarefa) {
   listaTarefas.forEach(function(conteudo, index) {
    if (tarefa === conteudo.tarefa) {
        listaTarefas.splice(index, 1)
    }
   })

   carregarInformacoes()
}


var formBusca = document.getElementById("formBusca");

inputBusca.addEventListener("input", function() {
    var texto = this.value.toLowerCase();
    var tarefasFiltradas = listaTarefas.filter(function(item) {
        return item.tarefa.toLowerCase().includes(texto);
    });
    exibirListaTarefas(tarefasFiltradas);
});
// Altere exibirListaTarefas para aceitar um parâmetro opcional
function exibirListaTarefas(tarefas = listaTarefas) {
    var html = document.getElementById("listaTarefas");
    html.innerHTML = "";

    tarefas.forEach(function(item) {
        html.innerHTML += `
            <div>
                <button onclick='concluirTarefa("${item.tarefa}")' title="Concluir Tarefa">
                    <img src="./assets/css/img/${item.concluido ? 'CheckCircleFill.png' : 'adicionar.png'}" alt="Concluir" />
                </button>
                <p>${item.tarefa}</p>
                <button onclick='excluirTarefa("${item.tarefa}")' title="Excluir Tarefa">
                    <img src="./assets/css/img/lixeira.png" alt="Icone Lixeira" />
                </button>
            </div>
        `;
    });
}