const tasks:string[] = [
  "Learn Typescript"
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

addTask("Learn React");
addTask("Learn React");
addTask("");
addTask("   ");
addTask("  Learn Python  ");
console.log(tasks);