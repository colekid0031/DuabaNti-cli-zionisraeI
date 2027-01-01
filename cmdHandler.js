import chalk from "chalk";


export  async function cmdHandler(command){
    switch (command) {
        case `planner`:
        case `plan`:
        case `plans`:
        case `planners`:
        console.log(chalk.green(`Opened planner: Please enter in your to do list one by one.`))
            return true;
        case 'help':
        case `helps`:
            console.log(`${chalk.redBright(`Commands are:`)}${chalk.whiteBright(` status, help, close, and planner.`)} `);
            return false;
        case 'status':
        case `statu`:
            console.log(chalk.green(`Planner clear nothing to do.`))
            return false;
        default:
            console.log(`${chalk.redBright(`Unknown Command entered: help to see list of commands.`)}`)
            return false;
    }
}

// Function handles the planner commands

export  async function plannerHandler(command){
    switch (command) {
        case `add note`:
        case `add notes`:
        case `addnote`:
        console.log(chalk.cyanBright(`planner is Open: ${chalk.greenBright(`Please enter in your to do list one by one.`)}`))
            return true;
        case 'help':
        case `helps`:
            console.log(`${chalk.redBright(`Commands are:`)}${chalk.whiteBright(` status, help, close, add note, and done ${chalk.redBright(`Note: done can only be ran after add notes, when you type in add notes please type in your plan one by one.`)}`)} `);
            return false;
        case 'status':
        case `statu`:
            console.log(chalk.green(`Planner Opened run ${chalk.whiteBright(`add note`)} to type in your to do list one by one. type done when done `))
            return false;
        case 'done':
            console.log(chalk.redBright(`Error: Only type done after add note has been run`));
            return false;
        default:
            console.log(`${chalk.redBright(`Unknown Command entered: type help to see list of commands.`)}`)
            return false;
        }
}

// Function handles the planner itself


export async function plannerHandle(command) {
    switch (command) {

        case 'done':
        case 'dones':
            return 'done';

        case 'close':
        case 'stop':
        case 'end':
            return 'close';

        case 'help':
        case 'helps':
            console.log(
                `${chalk.redBright('Commands:')} ${chalk.whiteBright('status, help, done, close')}`
            );
            return 'handled';

        case 'status':
        case 'statu':
            console.log(
                chalk.green('Planner running. Enter your items one by one.')
            );
            return 'handled';

        default:
            return 'item';
    }
}
