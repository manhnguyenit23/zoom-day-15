
let todos = ["Học HTML", "Học CSS", "Học JavaScript"];

const addTodo = task => {
    if (todos.indexOf(task) !== -1) {
        console.log("Công việc đã tồn tại!");
        return;
    }

    todos.push(task);
};

const removeTodo = index => {
    if (index < 0 || index >= todos.length) {
        console.log("Vị trí không hợp lệ!");
        return;
    }

    todos.splice(index, 1);
};

const updateTodo = (index, newTask) => {
    if (index < 0 || index >= todos.length) {
        console.log("Vị trí không hợp lệ!");
        return;
    }

    todos[index] = newTask;
};

const searchTodo = keyword => {
    const lowerKeyword = keyword.toLowerCase();

    return todos.filter(task =>
        task.toLowerCase().indexOf(lowerKeyword) !== -1
    );
};

const printTodos = () => {
    todos.forEach((task, index) => {
        console.log(`${index + 1}. ${task}`);
    });
};

addTodo("Học ReactJS");
addTodo("Học CSS");
removeTodo(0);
updateTodo(1, "Học JavaScript nâng cao");
removeTodo(10);
console.log(searchTodo("học"));
printTodos();
