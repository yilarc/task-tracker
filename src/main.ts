const tasks:string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
];

// console.log(tasks);

// Array räknar från 0, 1, 2,3 osv
// console.log(tasks[0]);
// console.log(tasks[1]);
// console.log(tasks[4]);

// Lägg till en uppgift + kolla om variabel finns i array

// console.log(tasks.includes("Learn React"));
function addTask(title: string): void {
    const trimmedTitle = title.trim();
    
    if (trimmedTitle === "") {
        console.log("Task title cannot be empty!");
        return;
    }

    if (!tasks.includes(trimmedTitle)) {
        tasks.push(trimmedTitle);
        console.log("Task added: " + trimmedTitle);
    }
    else {
        console.log("Task already exists!");
    }
}

// addTask("Learn React");
// addTask("Learn React");
// addTask("");
// addTask("   ");
// addTask("  Learn Python  ");
// console.log(tasks);


function getTaskCount(taskList:string []= tasks): number {
    return taskList.length;
}
// const totalTasks = getTaskCount();
// console.log(`Total tasks: ${totalTasks}`);

// Display a task list
function displayTasks(taskList: string[] = tasks): void {
console.log(`
================================
          TASK TRACKER
================================
    `);

if (taskList.length === 0) {
    console.log("No tasks available.");
}
else {
    taskList.forEach((task,index) => {
        console.log(`${index + 1}. ${task}`);
    });
}
console.log(`
================================
     Total tasks: ${getTaskCount(taskList)}
================================
`);
}


displayTasks();