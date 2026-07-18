function addTask() {

let input = document.getElementById("taskInput");

let task = input.value.trim();

if(task === ""){

alert("Please enter a task.");

return;

}

let li = document.createElement("li");

li.innerHTML = `
${task}
<button onclick="completeTask(this)">✔</button>
<button onclick="deleteTask(this)">🗑</button>
`;

document.getElementById("taskList").appendChild(li);

input.value = "";

}

function completeTask(button){

let task = button.parentElement;

task.style.textDecoration = "line-through";
task.style.color = "green";

}

function deleteTask(button){

button.parentElement.remove();

}function validateForm(){

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let phone=document.getElementById("phone").value.trim();
let message=document.getElementById("message").value.trim();

if(name==="" || email==="" || phone==="" || message===""){
alert("Please fill in all fields.");
return false;
}

let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
alert("Please enter a valid email address.");
return false;
}

let phonePattern=/^[0-9]+$/;

if(!phonePattern.test(phone)){
alert("Phone number should contain only digits.");
return false;
}

alert("Message sent successfully!");

return false;

}