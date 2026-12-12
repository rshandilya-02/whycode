import { ThemeDialogContent } from "../dialogs/theme-dialog";
import type { Commands, CommandContext } from "./types";

export const COMMANDS: Commands[] = [
    {
        name: "new",
        description: "Start a new conversation",
        value: "/new",
        action: (ctx) => {
            ctx.toast.show({message:"Starting new convo...."})
        }
    },
    {
        name: "exit",
        description: "Quit the application",
        value: "/exit",
        action: (ctx:CommandContext) => {
            ctx.exit();
        }
    },
    {
        name: "agents",
        description: "Switch agents",
        value: "/agents",
        action: (ctx) => {
            ctx.dialog.open({
                title: "Select Mode",
                children: <text>Agent Selection coming soon...</text>
            })
        }
    },
    {
        name: "models",
        description: "select AI model for generation",
        value: "/models",
        action: (ctx) => {
            ctx.dialog.open({
                title: "Select Model",
                children: <text>Model Selection coming soon...</text>
            })
        }
    },
    {
    name: "theme",
    description: "Change color theme",
    value: "/theme",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select Theme",
        children: <ThemeDialogContent />,
      })
    },
  },
]