import { TextareaRenderable, type KeyBinding } from "@opentui/core";
import { CommandMenu } from "./command-menu";
import { useCallback, useEffect, useRef } from "react";
import { useRenderer } from "@opentui/react";
import { useCommandMenu } from "./command-menu/use-command-menu";
import type { Commands } from "./command-menu/types";

type Props = {
    onSubmit: (text:string) => void;
    disabled?: boolean
};

export const TEXT_AREA_KEYBINDINGS: KeyBinding[] = [
    {name: "return", action: "submit"},
    {name: "enter", action: "submit"},
    {name: "return",shift:true, action: "newline"},
    {name: "enter",shift:true, action: "newline"},

]

export function Input({onSubmit,disabled=false}:Props) {

    const textareaRef = useRef<TextareaRenderable>(null);
    const onSubmitRef = useRef<()=>void>(()=>{});
    const renderer = useRenderer();

    const {
        showCommandMenu,
        commandQuery,
        selectedIndex,
        scrollRef,
        handleContentChange,
        resolveCommand,
        setSelectedIndex
    } = useCommandMenu();

    const handleCommandExecute = useCallback(
        (index:number) => {
            const command = resolveCommand(index);
            handleCommand(command);
        },[]
    );

    const handleTextareaContentChange = useCallback(()=>{
        const textarea = textareaRef.current;
        if(!textarea) return ;

        handleContentChange(textarea.plainText);
    },[])

    const handleSubmit = useCallback(()=>{
        if(disabled) return;

        const textarea = textareaRef.current;
        if(!textarea) return ;

        const text = textarea.plainText.trim();
        if(text.length===0) return;

        onSubmit(text);
        textarea.setText("");
    },[disabled,onSubmit])

    const handleCommand = useCallback((command:Commands | undefined) => {
        const textarea = textareaRef.current;
        if(!textarea || !command) return;

        textarea.setText("");

        if(command.action) {
            command.action({
                exit: () => renderer.destroy()
            })
        } else {
            textarea.insertText(command.value+" ");
        }
    },[renderer])

    useEffect(()=> {
        const textarea = textareaRef.current;
        if(!textarea) return ;
        console.log("Hello");

        textarea.onSubmit = () => {
            onSubmitRef.current();
        }
    },[]);

    onSubmitRef.current = ()=>{
        if (disabled) return ;
        if(showCommandMenu) {
            const command = resolveCommand(selectedIndex);
            handleCommand(command);
            return;
        }

        handleSubmit();
    }

  return (
    <box
      alignItems="center"
      width="100%"
      marginTop={1}
    >
      <box
        width={100}
        height={8}
        paddingLeft={2}
        paddingRight={2}
        paddingTop={1}
        backgroundColor="black"
      >

        <box 
        position="relative"
        justifyContent="center"
        paddingX={2}
        paddingY={1}
        backgroundColor="black"
        width="100%"
        gap={1}>
            {
                showCommandMenu && (
                    <box
                    position="absolute"
                    bottom="100%"
                    left={0}
                    width="100%"
                    backgroundColor="#1A1A24"
                    zIndex={10}>
                        <CommandMenu
                        query={commandQuery}
                        selectedIndex={selectedIndex}
                        scrollRef={scrollRef}
                        onSelect={setSelectedIndex}
                        onExecute={handleCommandExecute}>

                        </CommandMenu>
                    </box>
                )
            }
        
        <textarea
          ref={textareaRef}
          onContentChange={handleTextareaContentChange}
          width="100%"
          height={6}
          focused
          placeholder="what you want to build"
          focusedBackgroundColor="black"
          textColor="green"
          cursorColor="green"
          onSubmit={()=>{
            console.log("hello world")
          }}
          keyBindings={TEXT_AREA_KEYBINDINGS}
        />
        </box>
      </box>
    </box>
  );
}