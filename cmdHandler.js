import chalk from "chalk";


export  async function cmdHandler(command){
    switch (command) {
        case `planner`:
        console.log(chalk.green(`Opened planner: Please enter in your to do list one by one.`))
            return true;
        case 'help':
            console.log(`${chalk.redBright(`Commands are:`)}${chalk.whiteBright(` status, help, close, and planner.`)} `);
            return false;
        case 'status':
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
        console.log(chalk.cyanBright(`planner is Open: ${chalk.greenBright(`Please enter in your to do list one by one.`)}`))
            return true;
        case 'help':
            console.log(`${chalk.redBright(`Commands are:`)}${chalk.whiteBright(` status, help, close, add note, and done ${chalk.redBright(`Note: you must enter your to do list one at a time not in one line type done when done`)}`)} `);
            return false;
        case 'status':
            console.log(chalk.green(`Planner Opened type in your to do list one by one. type done when done `))
            return false;
        default:
            console.log(`${chalk.redBright(`Unknown Command entered: type help to see list of commands.`)}`)
            return false;
        }
}