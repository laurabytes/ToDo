const BotaoDeleta = () => {
    const criarBotao = document.createElement("button");
    criarBotao.classList.add("delete-button");
    criarBotao.innerText = 'Deletar';

    criarBotao.addEventListener('click', deletarTarefa);
    

    return criarBotao;
}

const deletarTarefa = (evento) => {
    const botaoDeleta = evento.target;
    const tarefa = botaoDeleta.parentElement;
    tarefa.remove();
}

export default BotaoDeleta;