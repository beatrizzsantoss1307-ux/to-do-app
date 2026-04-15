// Aguarda o carregamento completo do HTML
document.addEventListener("DOMContentLoaded", function () {

    // Seleciona os elementos do DOM
    const inputTarefa = document.getElementById("tarefa");
    const seletorPrioridade = document.getElementById("prioridade");
    const botaoAdicionar = document.getElementById("btnAdicionar");
    const lista = document.getElementById("lista");

    // Função para criar uma nova tarefa
    function criarTarefa(texto, prioridade) {

        // Cria o elemento <li>
        const li = document.createElement("li");

        // Adiciona classe de prioridade
        li.classList.add("tarefa", prioridade);

        // Cria o checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        // Cria o texto da tarefa
        const label = document.createElement("label");
        label.textContent = texto;

        // Evento de concluir tarefa
        checkbox.addEventListener("change", function () {
            if (checkbox.checked) {
                label.classList.add("concluida");
            } else {
                label.classList.remove("concluida");
            }
        });

        // Adiciona elementos no <li>
        li.appendChild(checkbox);
        li.appendChild(label);

        return li;
    }

    // Evento do botão adicionar
    botaoAdicionar.addEventListener("click", function () {

        const texto = inputTarefa.value.trim();
        const prioridade = seletorPrioridade.value;

        // Validação
        if (texto === "") {
            alert("Digite uma tarefa!");
            return;
        }

        // Cria a tarefa
        const novaTarefa = criarTarefa(texto, prioridade);

        // Adiciona na lista
        lista.appendChild(novaTarefa);

        // Limpa o input
        inputTarefa.value = "";
        inputTarefa.focus();
    });

});