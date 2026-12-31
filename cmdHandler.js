import chalk from "chalk";


export  async function cmdHandler(command){
let isplanner =false;
    switch (command) {
        case `planner`:
        let isplanner = true
        console.log(chalk.green(`Opened planner: Please enter in your to do list one by one.`))
            break;
        case 'help':
            console.log(`${chalk.redBright(`Commands are:`)}${chalk.whiteBright(` status, help, close, and planner.`)} `);
            break;
        case 'status':
            console.log(chalk.green(`Planner clear nothing to do.`))
            break;
        default:
            console.log(`${chalk.redBright(`Unknown Command enter: help to see list of commands.`)}`)
    }

}