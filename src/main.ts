#!/usr/bin/env node

import { logger } from "./_default";
import CLI from "./cli/cli";

const cli = new CLI()
try {
    cli.run()
} catch (error) {
    logger.error(error)
}