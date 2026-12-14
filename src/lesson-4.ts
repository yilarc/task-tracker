const tasks:string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio",
  "Read documentation",
];

// console.log(tasks);

// Array räknar från 0, 1, 2,3 osv
// console.log(tasks[0]);
// console.log(tasks[1]);
// console.log(tasks[4]);


// Check if a task exists
function taskExists(title: string): boolean {
    return tasks.includes(title);
}

// Add a task + trim
function addTask(title: string): void {
    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
        console.log("Task title cannot be empty!");
        return;
    }

    if (taskExists(trimmedTitle)) {
        console.log("Task already exists!");
        return;
    }

    tasks.push(trimmedTitle);

    console.log(`Task added: ${trimmedTitle}`);
}

// addTask("Learn React");
// addTask("Learn React");
// addTask("");
// addTask("   ");
// addTask("  Learn Python  ");
// console.log(tasks);

// Remove task
function removeTask(title:string):void {
    const index = tasks.indexOf(title);

if (index === -1) {
    console.log("Task not found!");
    return;
}

tasks.splice(index, 1);
console.log("Task removed: " + title);
}

// removeTask("Practice CSS");
// removeTask("Learn Java");



// get task count
function getTaskCount(taskList:string []= tasks): number {
    return taskList.length;
}
// const totalTasks = getTaskCount();
// console.log(`Total tasks: ${totalTasks}`);

function searchTasks(query: string): string[] {
    const searchQuery = query.toLowerCase();

    return tasks.filter(
        (task) => task.toLowerCase().includes(searchQuery)
    );
}

// console.log(searchTasks("LEARN"));
// console.log(searchTasks("css"));
// console.log(searchTasks("portfolio"));
// console.log(searchTasks("something"));

function getSortedTasks():string[] {
    return tasks.toSorted();
}

const sortedTasks = getSortedTasks();

// console.log("Original tasks:");
// console.log(tasks);

// console.log("Sorted tasks:");
// console.log(sortedTasks);

// displayTasks();
// displayTasks(searchTasks("learn"));
// displayTasks(getSortedTasks());


// Backup
function getBackup():string [] {
    return [...tasks];
} 

const backupTasks = getBackup();
backupTasks.push("Get backup");

// console.log("\nOriginal tasks:");
// console.log(tasks);

// console.log("\nBackup tasks:");
// console.log(backupTasks);

// Clear tasks
function clearTasks(): void {
    tasks.splice(0, tasks.length);
    console.log("No tasks available.");
}

// clearTasks();
// displayTasks();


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
// displayTasks();

