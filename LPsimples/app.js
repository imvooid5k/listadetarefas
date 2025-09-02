 // Aguarda o DOM ser totalmente carregado para executar o script
        document.addEventListener('DOMContentLoaded', () => {
            // Selecionando os elementos do DOM
            const tarefaInput = document.getElementById('tarefaInput');
            const addBtn = document.getElementById('addBtn');
            const listaTarefas = document.getElementById('listaTarefas'); // Agora esta linha funciona!
            const clearBtn = document.getElementById('clearBtn');

            // --- FUNÇÕES ---

            // Função para carregar tarefas do localStorage ao iniciar a página
            const carregarTarefas = () => {
                const tarefasSalvas = JSON.parse(localStorage.getItem('tarefas')) || [];
                tarefasSalvas.forEach(textoTarefa => criarElementoTarefa(textoTarefa));
            };

            // Função para salvar o estado atual da lista no localStorage
            const salvarTarefas = () => {
                const tarefas = [];
                document.querySelectorAll('#listaTarefas li').forEach(item => {
                    tarefas.push(item.textContent);
                });
                localStorage.setItem('tarefas', JSON.stringify(tarefas));
            };

            // Função para criar um novo item de tarefa na lista (<li>)
            const criarElementoTarefa = (textoTarefa) => {
                const li = document.createElement('li');
                li.textContent = textoTarefa;

                li.addEventListener('click', () => {
                    li.remove();
                    salvarTarefas();
                });

                listaTarefas.appendChild(li);
            };

            // Função principal para adicionar uma nova tarefa
            const adicionarTarefa = () => {
                const textoTarefa = tarefaInput.value.trim();
                if (textoTarefa !== '') {
                    criarElementoTarefa(textoTarefa);
                    salvarTarefas();
                    tarefaInput.value = '';
                    tarefaInput.focus();
                }
            };

            // Função para limpar todas as tarefas
            const limparTudo = () => {
                listaTarefas.innerHTML = '';
                localStorage.removeItem('tarefas');
            };

            // --- EVENTOS ---

            carregarTarefas();
            addBtn.addEventListener('click', adicionarTarefa);
            tarefaInput.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    adicionarTarefa();
                }
            });
            clearBtn.addEventListener('click', limparTudo);
        });