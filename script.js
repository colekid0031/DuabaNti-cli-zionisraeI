import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import chalk from 'chalk';
import { cmdHandler, plannerHandler } from './cmdHandler.js';
import { fixInput } from './validateInput.js';
import { runPlanner } from './planner.js';

let closed = false;
const rl = readline.createInterface({ input, output });
while (true) {
    const Entry = await rl.question(': ');
    console.log(`Command ran: ${chalk.whiteBright(`${Entry}`)}`);
// basic capital protection

 const userEntry = fixInput(Entry);
// exit is they type close
if (userEntry === 'close' || userEntry === 'stop' || userEntry === 'end') {
    console.log(chalk.red('Closing terminal...'));
    closed = true;
    break;
}
 
let plannerKey = await cmdHandler(userEntry);
if(plannerKey){
    break;
}
}
rl.close(); // Important: exits the script when done


if (!closed) {
    const pl = readline.createInterface({ input, output });

    while (true) {
        const Entry = await pl.question(`: `)
        console.log(`Command ran: ${chalk.whiteBright(`${Entry}`)}`);
// basic capital protection
        const userEntry = fixInput(Entry);
     
// exit is they type close
    if (userEntry === 'close' || userEntry === 'stop' || userEntry === 'end') {
        console.log(chalk.red('Closing terminal...'));
        closed = true;
        break;
    }

let planner = await plannerHandler(userEntry);

if(planner){
     console.log(chalk.green(`suscessful Run`))
    break;
}
}
pl.close(); // Important: exits the script when done
}

if (!closed) {
    await runPlanner();
}