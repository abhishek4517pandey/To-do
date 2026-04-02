const inputbox=document.getElementById("text");
const listContainer=document.getElementById("list-container");
function addTask(){
    if(inputbox.value===''){
        alert("You must write something!");
    }
    else{
        let li=document.createElement("li");
        li.textContent=inputbox.value;
        listContainer.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        inputbox.value = "";
    }
    localStorage();
}
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        localStorage();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        localStorage();
    }
});

function localStorage(){
    localStorage.setItem("tasks", listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("tasks");
}
showTask();