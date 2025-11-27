document.getElementById("addBtn").addEventListener("click", function () {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  
  const span = document.createElement("span");
  span.innerText = taskText;

  
  const doneBtn = document.createElement("button");
  doneBtn.innerText = "Mark Done";
  doneBtn.classList.add("doneBtn");

  doneBtn.onclick = function () {
    li.classList.toggle("done");

    if (li.classList.contains("done")) {
      doneBtn.innerText = "Undo";
    } else {
      doneBtn.innerText = "Mark Done";
    }
  };

  
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.classList.add("deleteBtn");

  deleteBtn.onclick = function () {
    li.remove();
  };

  
  li.appendChild(span);
  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  
  document.getElementById("taskList").appendChild(li);

  
  input.value = "";
});
