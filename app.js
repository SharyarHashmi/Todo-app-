let todoinput = document.querySelector("#input")
let todoarray = []
let ol = document.querySelector("#todo-ol")


function addTodo(){
    ol.innerHTML = ""
    todoarray.push (todoinput.value)

 for (let i = 0; i < todoarray.length; i++) {
    ol.innerHTML += `<li>${todoarray[i]}
    <button onclick= TodoDelete(${i})>Delete</button>
    <button onclick= editTodo(${i})>Edit</button></li>`
}
}

function TodoDelete(index){
     ol.innerHTML = ""
    todoarray.splice(index, 1)
     for (let i = 0; i < todoarray.length; i++) {
    ol.innerHTML += `<li>${todoarray[i]}
    <button onclick= TodoDelete(${i})>Delete</button>
    <button>Edit</button></li>`
}
}

function editTodo(index){
    let newTodo = prompt("Enter new todo:")
     ol.innerHTML = ""
    todoarray.splice(index , 1 , newTodo)
        
     for (let i = 0; i < todoarray.length; i++) {
    ol.innerHTML += `<li>${todoarray[i]}
    <button onclick= TodoDelete(${i})>Delete</button>
    <button>Edit</button></li>`
}
}



