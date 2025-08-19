import BotaoConclui from "./componentes/concluiTarefa.js";
import BotaoDeleta from "./componentes/deletaTarefa.js";

const criarTarefa = (evento) => {
  evento.preventDefault();

  const lista = document.querySelector("[data-list]");
  const input = document.querySelector("[data-form-input]");
  const valor = input.value;

  const tarefa = document.createElement("li");
  tarefa.classList.add("task")
  const conteudo = `<p class = "content">${valor}</p>`;

  tarefa.innerHTML = conteudo;

  lista.appendChild(tarefa);
  tarefa.appendChild(BotaoConclui());
  tarefa.appendChild(BotaoDeleta());
  input.value = "";

};

const novaTarefa = document.querySelector("[data-form-button]");

novaTarefa.addEventListener('click',criarTarefa );//Referência de Função




//CRIAÇÃO DE ELEMENTOS
//<li><p></p></li>
//createElement(); -> cria o elemento
//appendChild(); -> insere um elemento na tag anterior
//innerHTML; -> insere um html atraves javascript;


//EVENTO 
//ONDE VAI ACONTECER - BOTÃO
//QUAL EVENTO VAI ACONTECER - CLIQUE NO BOTÃO
//O QUE VAI ACONTECER - FUI CLICADO - AÇÃO => FUNÇAO

//preventDefault()-> previne o comportamento o padrão do formulário.

//function soma (num1,num2){
  //  console.log(num1+num2);

//}
//soma (3,7) --> Invocar

//const multiplicar = (num1,num2) => num1*num2;

//multiplicar (3,7);