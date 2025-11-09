const taskInput = document.getElementById("taskInput")
    const taskList = document.getElementById("taskList")
    let editId = null

    function addTask() {
      const taskText = taskInput.value.trim()

      if (taskText === "") {
        alert("Please enter a task")
        return
      }

      if (editId) {
        const taskToEdit = document.getElementById(editId)
        taskToEdit.querySelector(".text").textContent = taskText
        editId = null
        taskInput.value = ""
        return
      }

      const li = document.createElement("li")
      li.id = Date.now() // unique id

      const span = document.createElement("span")
      span.className = "text"
      span.textContent = taskText

      const actions = document.createElement("div")
      actions.className = "actions"

      const editBtn = document.createElement("button")
      editBtn.textContent = "Edit"
      editBtn.onclick = function() {
        taskInput.value = span.textContent
        editId = li.id
      }

      const delBtn = document.createElement("button")
      delBtn.textContent = "Delete"
      delBtn.classList.add("delete")
      delBtn.onclick = function() {
        li.remove()
      }

      actions.appendChild(editBtn)
      actions.appendChild(delBtn)
      li.appendChild(span)
      li.appendChild(actions)
      taskList.appendChild(li)
      taskInput.value = ""
    }