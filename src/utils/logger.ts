import chalk from 'chalk'; 

export default class Logger {

    private format(args: any) {
        return args.map(String).join(' ');
    }

    log(...args: any) {
        console.log(chalk.whiteBright(this.format(args)));
    }

    warning(...args: any) {
        console.log(chalk.yellow(this.format(args)));
    }

    highlight(...args: any) {
        console.log(chalk.bgCyanBright(this.format(args)));
    }

    info(...args: any) {
        console.log(chalk.greenBright(this.format(args)));
    }
    error(...args: any) {
        console.log(chalk.redBright(this.format(args)));
    }
    success(...args: any) {
        console.log(chalk.blueBright(this.format(args)));
    }

    cli() {

        const title = `
        
                ██████╗ █████╗  ██████╗██╗  ██╗███████╗    ██████╗ ██████╗  ██████╗ ██╗  ██╗   ███████╗███████╗██████╗ ██╗   ██╗███████╗██████╗ 
                ██╔════╝██╔══██╗██╔════╝██║  ██║██╔════╝    ██╔══██╗██╔══██╗██╔═══██╗╚██╗██╔╝   ██╔════╝██╔════╝██╔══██╗██║   ██║██╔════╝██╔══██╗
                ██║     ███████║██║     ███████║█████╗      ██████╔╝██████╔╝██║   ██║ ╚███╔╝    ███████╗█████╗  ██████╔╝██║   ██║█████╗  ██████╔╝
                ██║     ██╔══██║██║     ██╔══██║██╔══╝      ██╔═══╝ ██╔══██╗██║   ██║ ██╔██╗    ╚════██║██╔══╝  ██╔══██╗██║   ██║██╔══╝  ██╔══██╗
                ╚██████╗██║  ██║╚██████╗██║  ██║███████╗    ██║     ██║  ██║╚██████╔╝██╔╝ ██╗   ███████║███████╗██║  ██║╚██████╔╝███████╗██║  ██║
                 ╚═════╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝    ╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝   ╚══════╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝

        `;

        console.log(chalk.cyan.bold(title));
    }

    server(port: number, url: string) {
        console.log(chalk.gray("──────────────────────────────────────────────────"));
        console.log(chalk.greenBright(` Server running on port: http://localhost:`) + chalk.white.bold(port));
        console.log(chalk.blueBright(` Forwarding to Origin: `) + chalk.white.bold(url));
        console.log(chalk.gray("──────────────────────────────────────────────────"));
    }

}