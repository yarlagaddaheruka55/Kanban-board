const boardData = JSON.parse(localStorage.getItem("kanban")) || {
todo:[],
progress:[],
done:[]
};

function saveData(){
localStorage.setItem("kanban",JSON.stringify(boardData));
}

function render(){

document.querySelectorAll(".cards").forEach(card=>card.innerHTML="");

for(let column in boardData){

const container=document.querySelector(`[data-column="${column}"] .cards`);

boardData[column].forEach((task,index)=>{

const card=document.createElement("div");

card.className="card";

card.draggable=true;

card.innerText=task;

card.dataset.column=column;

card.dataset.index=index;

card.addEventListener("dragstart",dragStart);

card.addEventListener("dragend",dragEnd);

container.appendChild(card);

});

}

saveData();

}

function dragStart(){

this.classList.add("dragging");

}

function dragEnd(){

this.classList.remove("dragging");

}

document.querySelectorAll(".cards").forEach(container=>{

container.addEventListener("dragover",e=>{

e.preventDefault();

});

container.addEventListener("drop",function(){

const dragged=document.querySelector(".dragging");

const from=dragged.dataset.column;

const index=dragged.dataset.index;

const task=boardData[from][index];

boardData[from].splice(index,1);

const to=this.parentElement.dataset.column;

boardData[to].push(task);

render();

});

});

document.querySelectorAll(".add-card button").forEach(button=>{

button.addEventListener("click",function(){

const input=this.previousElementSibling;

const text=input.value.trim();

if(text==="") return;

const column=this.closest(".column").dataset.column;

boardData[column].push(text);

input.value="";

render();

});

});

render();
