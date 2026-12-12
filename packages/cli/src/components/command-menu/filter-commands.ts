import type { Commands } from "./types";
import { COMMANDS } from "./commands";


export function getFilteredCommands(query: string): Commands[] {
    if(query.length === 0 ) return COMMANDS;
    return COMMANDS.filter((command)=>command.name.toLowerCase().startsWith(query.toLowerCase()));

}