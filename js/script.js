document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filterInput = document.getElementById("filter-input");
  const errorMsg = document.getElementById("error-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
      errorMsg.textContent = "Please enter both task and date!";
      return;
    }
    errorMsg.textContent = "";

    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${task}</strong> <small>(${date})</small></span>
      <button class="delete-btn">Delete</button>
    `;

    todoList.appendChild(li);

    todoInput.value = "";
    dateInput.value = "";
  });


  todoList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      e.target.parentElement.remove();
    }
  });


  filterInput.addEventListener("input", (e) => {
    const filterText = e.target.value.toLowerCase();
    document.querySelectorAll("#todo-list li").forEach((li) => {
      const text = li.textContent.toLowerCase();
      li.style.display = text.includes(filterText) ? "flex" : "none";
    });
  });
});
