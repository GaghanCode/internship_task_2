const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        filterTasks();
    });
});

// Clear completed button
clearCompletedBtn.addEventListener("click", () => {
    const completedItems = document.querySelectorAll(".task-item .completed");
    completedItems.forEach(span => {
        const li = span.closest(".task-item");
        li.classList.add("removing");
        setTimeout(() => li.remove(), 300);
    });
    setTimeout(updateCount, 310);
});

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        taskInput.style.borderColor = "#ef4444";
        taskInput.style.boxShadow = "0 0 15px rgba(239, 68, 68, 0.3)";
        setTimeout(() => {
            taskInput.style.borderColor = "";
            taskInput.style.boxShadow = "";
        }, 1000);
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task-item");
    li.dataset.status = "active";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("task-check");

    const span = document.createElement("span");
    span.textContent = taskText;
    span.classList.add("task-text");

    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            span.classList.add("completed");
            li.dataset.status = "completed";
        } else {
            span.classList.remove("completed");
            li.dataset.status = "active";
        }
        updateCount();
        filterTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> Delete';
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        li.classList.add("removing");
        setTimeout(() => {
            li.remove();
            updateCount();
            showEmptyState();
        }, 300);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
    taskInput.focus();
    updateCount();
    showEmptyState();
}

function updateCount() {
    const activeTasks = document.querySelectorAll('.task-item[data-status="active"]').length;
    const total = document.querySelectorAll('.task-item').length;
    taskCount.textContent = `${activeTasks} task${activeTasks !== 1 ? "s" : ""} left`;
}

function filterTasks() {
    const items = document.querySelectorAll(".task-item");
    items.forEach(item => {
        const status = item.dataset.status;
        if (currentFilter === "all") {
            item.style.display = "flex";
        } else if (currentFilter === "active" && status === "active") {
            item.style.display = "flex";
        } else if (currentFilter === "completed" && status === "completed") {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
    showEmptyState();
}

function showEmptyState() {
    const existing = document.querySelector(".empty-state");
    if (existing) existing.remove();

    const visibleItems = [...document.querySelectorAll(".task-item")].filter(
        item => item.style.display !== "none"
    );

    if (visibleItems.length === 0) {
        const emptyDiv = document.createElement("div");
        emptyDiv.classList.add("empty-state");

        if (currentFilter === "all") {
            emptyDiv.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto 10px"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>No tasks yet. Add one above!';
        } else if (currentFilter === "active") {
            emptyDiv.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto 10px"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>No active tasks. Well done!';
        } else {
            emptyDiv.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto 10px"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>No completed tasks yet.';
        }

        taskList.appendChild(emptyDiv);
    }
}

// Initialize empty state
showEmptyState();
