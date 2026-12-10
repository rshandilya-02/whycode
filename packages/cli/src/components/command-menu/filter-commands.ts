import type { Commands } from "./types";
import { COMMANDS } from "./commands";


export function getFilteredCommands(query: string): Commands[] {
    console.log("query",query.length);
    if(query.length === 0 ) return COMMANDS;
    return COMMANDS.filter((command)=>command.name.toLowerCase().startsWith(query.toLowerCase()));

}