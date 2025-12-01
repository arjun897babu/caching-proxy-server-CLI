import yargsCLI, { Argv, hide, number } from 'yargs'
import { hideBin } from 'yargs/helpers'
import Server from '../server/server';
import Cache from '../server/cache';
import { BuiltCMD } from '../utils/constants';
import { logger } from '../_default';
import chalk from 'chalk';


const cache = new Cache()

const server = new Server()

export default class CLI {
    private cli: Argv
    constructor() {
        this.cli = yargsCLI(hideBin(process.argv));
    }
    run() {

        this.cli
            .scriptName('caching-proxy-server')
            .usage(chalk.greenBright(`$0 --port <port number> --origin <proxy url>\n$0 --clear-cache`))
            .help()
            .option(
                BuiltCMD.PORT,
                {
                    type: 'string',
                    description: 'Port to run proxy server on'
                },
            )
            .option(
                BuiltCMD.ORIGIN,
                {
                    type: 'string',
                    description: 'Origin base URL to proxy to'
                }
            )
            .option(BuiltCMD.CLEAR_CACHE,
                {
                    type: 'boolean',
                    description: 'Clear cache before starting',
                }
            )
            .check((argv) => {
                logger.cli()
                if (argv[BuiltCMD.CLEAR_CACHE]) return true
                if (
                    !argv.port
                    || !argv.origin
                ) {
                    throw new Error(
                        "unknown arguments : You must provide both --port and --origin, or use --clear-cache."
                    );
                }

                return true

            })
            .strict()
            .fail((msg) => {
                logger.error(msg)
                process.exit(1)
            })
            .parseAsync()
            .then(argv => this.check(argv))



    }

    /**
    * 
    * @param port   - The port number on which the proxy server will listen.
    * @param origin - The base URL of the origin server to which requests will be forwarded.
    */

    private async start(port: number, origin: string) {
        await server.startServer(port, origin)
    }

    /**
     * Clears the entire in-memory cache.
     */

    private clear() {
        cache.clear();
        logger.success('cache cleared successfully')
    }

    /**
     * 
     * @param argv - The parsed command-line arguments object provided by the CLI parser.
     * @returns    - Executes either the cache clearing operation or the proxy startup process
     */

    private check(argv: any) {
        return argv[BuiltCMD.CLEAR_CACHE] ?
            this.clear()
            : this.start(argv[BuiltCMD.PORT], argv[BuiltCMD.ORIGIN])
    }

}