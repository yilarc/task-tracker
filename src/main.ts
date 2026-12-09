// Application Information
const appName: string = "Task Tracker";
const appVersion: string = "1.0.0";

// Task Information
const taskTitle: string = "Learn TypeScript";
const taskDescription: string = "Practice TypeScript fundementals";
const priority: number = 3;
const estimatedMinutes: number = 60;

let spentMinutes: number = 70;
let isCompleted: boolean = false;
let exceededMinutes: number = 0;

// console.log(appName);
// console.log("Remaining time: " + (estimatedMinutes - spentMinutes) + " minutes");
// console.log("Time used: " + (spentMinutes / estimatedMinutes) * 100 + "%");

// Time information calculations

let remainingMinutes: number = estimatedMinutes - spentMinutes;
const timeUsedPercentage: number = (spentMinutes / estimatedMinutes) * 100;

if (remainingMinutes < 0) {
    exceededMinutes = -remainingMinutes;
    remainingMinutes = 0;
}


//  Determine task status
const status = isCompleted ? "Completed" : "Not completed"; 

//  Determine priority level 
let priorityLabel: string;

switch (priority) {
    case 1:
        priorityLabel = "Low";
        break;
    case 2:
        priorityLabel = "Medium";
        break;
    case 3:
        priorityLabel = "High";
        break;
    default:
        priorityLabel = "Unknown";
        break;
}


console.log(`
${appName} - Version ${appVersion}
_________________________________

Title: ${taskTitle} 
Description: ${taskDescription}
    
Priority: ${priorityLabel}
Status: ${status}

_________________________________

Time information

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Time used: ${timeUsedPercentage}%
Exceeded time: ${exceededMinutes} minutes
`);

//  Warning messages

if (priority == 3 && !isCompleted) {
    console.log("Warning: This task has a high priority")
}

if (remainingMinutes < 1 && !isCompleted) {
    console.log("Warning: No estimated time remaining")
}

if (isCompleted) {
    console.log("Great job! Task completed")
}