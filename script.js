import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import chalk from 'chalk';
import { cmdHandler } from './cmdHandler.js';

const rl = readline.createInterface({ input, output });
while (true) {
    const Entry = await rl.question(': ');
    console.log(`Command ran: ${chalk.whiteBright(`${Entry}`)}`);
// basic capital protection
let userEntry = Entry.toLowerCase()
 userEntry = userEntry.trimEnd();
// exit is they type close
    if (userEntry === 'close') {
        console.log (`${chalk.red( `Closing terminal...`)}`)
        break;
    }
 
    cmdHandler(userEntry);


}


rl.close(); // Important: exits the script when done