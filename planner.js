
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fixInput } from './validateInput.js';
import chalk from 'chalk';
import { appendFile } from 'node:fs/promises';
import { plannerHandle } from './cmdHandler.js';

export async function runPlanner() {

    const addNote = readline.createInterface({ input, output });

    let i = 1;
    let item;

    while (true) {

        item = await addNote.question(`Item Entry ${i}: `);

        const itemEntry = fixInput(item);

        // Handle commands
        const command = await plannerHandle(itemEntry);

        if (command === 'close') {
            console.log(chalk.red('Closing planner...'));
            break;
        }

        if (command === 'done') {
            console.log(chalk.green('Planner finished. All items saved.'));
            await appendFile('./planner.txt', `|||||||||||||||||Saved Notes|||||||||||||||||\n`);

            break;
        }

        if (command === 'handled') {
            continue;
        }

        // Save ordinary items
        await appendFile(`./planner.txt`, `${i}. ${item}\n`);
        console.log(chalk.greenBright(`Successfully saved item ${i}`));

        i++;
    }

    addNote.close();
}
