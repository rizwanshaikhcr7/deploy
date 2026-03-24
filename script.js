document.getElementById('add-btn').addEventListener('click', function() {
    const input = document.getElementById('todo-input');
    const taskValue = input.value;

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        ${taskValue}
        <button class="delete-btn">Delete</button>
    `;

    // Remove task event
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
    });

    document.getElementById('todo-list').appendChild(li);
    input.value = ""; // Clear input
});