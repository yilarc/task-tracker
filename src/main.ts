// Application Information
const appName: string = "Task Tracker";
const appVersion: string = "1.0.0";

// Task Information
const taskTitle: string = "Learn TypeScript";
const taskDescription: string = "Practice TypeScript fundementals";
const priority: number = 3;
const estimatedMinutes: number = 60;

let spentMinutes: number = 30;
let isCompleted: boolean = false;

// console.log(appName);
// console.log("Remaining time: " + (estimatedMinutes - spentMinutes) + " minutes");
// console.log("Time used: " + (spentMinutes / estimatedMinutes) * 100 + "%");

// Time information calculations

const remainingMinutes: number = estimatedMinutes - spentMinutes;
const timeUsedPercentage: number = (spentMinutes / estimatedMinutes) * 100;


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

_________________________________

Time information

Remaining time: ${remainingMinutes} minutes
Time used: ${timeUsedPercentage}%

`);