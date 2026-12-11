const tasks:string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio",
  "Read documentation",
];

console.log(tasks);

// Array räknar från 0, 1, 2,3 osv
// console.log(tasks[0]);
// console.log(tasks[1]);
// console.log(tasks[4]);

// Lägg till en uppgift + kolla om variabel finns i array
const newTask = "Learn React";
// console.log(tasks.includes("Learn React"));

if (!tasks.includes(newTask)) {
    tasks.push(newTask);
    console.log("Task added: " + newTask);
}
else {
    console.log("Task already exists!");
}

console.log(tasks);

// Ta bort en uppgift + hitta index
const taskToRemove = "Learn Git";

// console.log(tasks.includes("Learn Git"));
// console.log(tasks.indexOf("Learn Git"));

const index = tasks.indexOf("Learn Git");


if (tasks.includes(taskToRemove)) {
    tasks.splice(index, 1);
    console.log("Task removed: " + taskToRemove);
}
else {
    console.log("Task not found!");
}

console.log(tasks);

// Sök efter en uppgift
const searchTask = "Practice CSS";
console.log(`Search: ${searchTask}`); 

if (tasks.includes(searchTask)) {
    console.log("Result: Task found!")
}
else {
    console.log("Result: Task not found!")
}

// Presentera alla uppgifter + Hantera en tom uppgiftslista

console.log(`
================================
          TASK TRACKER
================================
    `);

if (tasks.length === 0) {
    console.log("No tasks available.");
}
else {
    for (let i = 0; i < tasks.length; i++) {
        console.log(`${i + 1}. ${tasks[i]}`);
    }
}

// Skapa kopia av uppgiftslistan + \n för ny rad
const backupTasks = [...tasks];

backupTasks.push("Learn Python");

console.log("\nOriginal tasks:");
console.log(tasks);

console.log("\nBackup tasks:");
console.log(backupTasks);