import { Project } from "./modules/project.js";
import { Todo } from "./modules/todo.js";
import { Storage } from "./modules/storage.js";

let projects = Storage.loadProjects();
if (projects.length === 0) {
  projects.push(Project("Default Project"));
}

let currentProjectIndex = 0;
const projectList = document.getElementById("projects");
const todoList = document.getElementById("todos");
const projectTitle = document.getElementById("current-project");

function renderProjects() {
  projectList.innerHTML = "";
  projects.forEach((project, index) => {
    const li = document.createElement("li");
    li.textContent = project.name;
    li.addEventListener("click", () => {
      currentProjectIndex = index;
      renderTodos();
    });
    projectList.appendChild(li);
  });
  Storage.saveProjects(projects);
}

function renderTodos() {
  const currentProject = projects[currentProjectIndex];
  projectTitle.textContent = currentProject.name;
  todoList.innerHTML = "";

  currentProject.todos?.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = `${todo.title} (${todo.dueDate}) [${todo.priority}]`;
    li.addEventListener("click", () => {
      currentProject.removeTodo(index);
      renderTodos();
    });
    todoList.appendChild(li);
  });
  Storage.saveProjects(projects);
}

document.getElementById("add-project").addEventListener("click", () => {
  const name = prompt("Enter project name:");
  if (name) {
    projects.push(Project(name));
    renderProjects();
  }
});

document.getElementById("add-todo").addEventListener("click", () => {
  const title = prompt("Title:");
  const desc = prompt("Description:");
  const due = prompt("Due Date (YYYY-MM-DD):");
  const prio = prompt("Priority (Low/Med/High):");

  if (title && due) {
    projects[currentProjectIndex].addTodo(Todo(title, desc, due, prio));
    renderTodos();
  }
});

renderProjects();
renderTodos();
