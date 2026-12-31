import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import chalk from 'chalk';
import { cmdHandler, plannerHandler } from './cmdHandler.js';
import { fixInput } from './validateInput.js';

const rl = readline.createInterface({ input, output });
while (true) {
    const Entry = await rl.question(': ');
    console.log(`Command ran: ${chalk.whiteBright(`${Entry}`)}`);
// basic capital protection

 const userEntry = fixInput(Entry);
// exit is they type close
    if (userEntry === 'close') {
        console.log (`${chalk.red( `Closing terminal...`)}`)
        break;
    }
 
let plannerKey = await cmdHandler(userEntry);
if(plannerKey){
    break;
}


}
rl.close(); // Important: exits the script when done

const pl = readline.createInterface({ input, output });
while (true) {
    const Entry = await pl.question(`: `)
    console.log(`Command ran: ${chalk.whiteBright(`${Entry}`)}`);
// basic capital protection
     const userEntry = fixInput(Entry);
     
// exit is they type close
    if (userEntry === 'close') {
        console.log (`${chalk.red( `Closing terminal...`)}`)
        break;
    }

let planner = await plannerHandler(userEntry);

if(planner){
     console.log(chalk.green(`suscessful Run`))
    break;
}
}
rl.close(); // Important: exits the script when done

runPlanner()
