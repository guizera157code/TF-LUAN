

document.addEventListener("DOMContentLoaded", async () => {

    const toDos = [
        "Estudar HTML semântico",
        "Praticar CSS básico",
        "Revisar seletores CSS",
        "Montar página com Flexbox",
        "Adicionar responsividade com media queries",
        "Estudar JavaScript básico",
        "Praticar manipulação do DOM",
        "Implementar evento de clique em botão",
        "Criar lista dinâmica com JS",
        "Estudar funções em JavaScript",
        "Aprender sobre arrays e objetos",
        "Praticar laços (for, while)",
        "Estudar fetch() e requisições HTTP",
        "Consumir API simples (ex: Pokédex)",
        "Criar mini-projeto integrando tudo"
    ];

    const sectionElement = document.getElementById("list-wrapper"); // Obtem a section
    const inputElement = document.getElementsByTagName("input")[0]; // Obtem o input
    const buttonListAddElement = document.getElementsByClassName("btn")[0];

    const ulElement = document.createElement("ul"); // Cria o ul

    ulElement.setAttribute("class", "list-todos"); // Adiciona uma classe ao ul // JEITO NÃO RECOMENDADO

    toDos.forEach((toDo) => {
        const liElement = document.createElement("li"); // Cria o li

        liElement.innerText = toDo; // Adiciona o texto do toDo ao li
        ulElement.append(liElement); // Adiciona o li ao ul

        console.log(liElement);
    });

    buttonListAddElement.addEventListener("click", (event) => {
        console.log("click");

        const newTodo = inputElement.value; // Pega o valor do input para criar um novo toDo

        if (newTodo === null || newTodo === "") { // Se o valor for nulo ou vazio, não faz nada e para
            return;
        }

        const liElement = document.createElement("li"); // Cria o li para o novo toDo

        const buttonElement = document.createElement("button"); // Cria o botão de excluir do toDo

        buttonElement.addEventListener("click", (event) => { // Ações do botão de excluir
            const currentButtonElement = event.currentTarget; // Pega o botão que foi clicado
            const currentLiElement = currentButtonElement.parentElement; // Pega o li pai do botão clicado

            currentLiElement.remove(); // Remove o li da lista
        });

        buttonElement.innerHTML = "<strong>Excluir</strong>"; // Adiciona o texto ao botão de excluir

        liElement.append(newTodo, " ", buttonElement); // Adiciona o texto do novo toDo e o botão ao li

        ulElement.append(liElement); // Adiciona o li no ul

        inputElement.value = ""; // Limpa o input depois de adicionar o novo toDo
    });

    sectionElement.append(ulElement); // Adiciona o ul à section


});