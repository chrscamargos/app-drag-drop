import "./QuadroTarefas.css"
import { useState } from "react"

export default function QuadroTarefas() {
    const [tarefas, setTarefas] = useState([
        { id: '1', texto: 'Prototipar componente - login', status: 'a fazer' },
        { id: '2', texto: 'Criar repositório no GitHub', status: 'a fazer' },
        { id: '3', texto: 'Modelar o Banco de Dados', status: 'concluido' },
        { id: '4', texto: 'Diagramar classes da API', status: 'fazendo' },
        { id: '5', texto: 'Implementar autenticação com JWT', status: 'a fazer' },
        { id: '6', texto: 'Configurar rotas no React Router', status: 'fazendo' },
        { id: '7', texto: 'Criar endpoints de cadastro de usuários', status: 'a fazer' },
        { id: '8', texto: 'Validar formulários de entrada', status: 'a fazer' },
        { id: '9', texto: 'Configurar variáveis de ambiente (.env)', status: 'concluido' },
        { id: '10', texto: 'Escrever testes unitários dos serviços', status: 'fazendo' },
    ]);

    const handleDragStart = (e, idTarefa) => {
        e.dataTransfer.setData('idTarefa', idTarefa);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e, novoStatus) => {
        const idTarefa = e.dataTransfer.getData('idTarefa');
        setTarefas(tarefasAtuais =>
            tarefasAtuais.map(tarefa => {
                if (tarefa.id === idTarefa) {
                    return { ...tarefa, status: novoStatus }
                }

                return tarefa;
            })
        );
    };

    const renderizarTarefas = (statusColuna) => {
        return tarefas
            .filter(tarefa => tarefa.status === statusColuna)
            .map(tarefa => (
                <div
                    key={tarefa.id}
                    className="cartao"
                    draggable="true"
                    onDragStart={(e) => handleDragStart(e, tarefa.id)}
                >
                    {tarefa.texto}
                </div>
            ));
    };

    return (
        <div className='quadro-container'>
            <div
                className='coluna'
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'a fazer')}
            >
                <h2>A Fazer</h2>
                {renderizarTarefas('a fazer')}
            </div>

            <div
                className='coluna'
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'fazendo')}
            >
                <h2>Fazendo</h2>
                {renderizarTarefas('fazendo')}
            </div>

            <div
                className='coluna'
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'concluido')}
            >
                <h2>Concluído</h2>
                {renderizarTarefas('concluido')}
            </div>
        </div>
    );
}