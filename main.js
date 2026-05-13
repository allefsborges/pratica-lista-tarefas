$(document).ready(function() {
    
    // Captura o evento de submeter o formulário
    $('#form-tarefa').on('submit', function(e) {
        e.preventDefault(); // Impede a página de recarregar

        // Pega o valor do input
        const novaTarefa = $('#input-tarefa').val();
        
        // Cria o elemento <li> e adiciona à lista <ul> (Item 2 da Captura de Tela (1346).png)
        const novoItem = $('<li></li>').text(novaTarefa);
        $('#lista-tarefas').append(novoItem);

        // Limpa o campo de texto
        $('#input-tarefa').val('');
    });

    // Evento de clique para riscar a tarefa (Item 3 da Captura de Tela (1346).png)
    $('#lista-tarefas').on('click', 'li', function() {
        $(this).toggleClass('concluido');
    });

});