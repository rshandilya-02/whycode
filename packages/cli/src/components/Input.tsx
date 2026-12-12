import { TextareaRenderable, type KeyBinding } from "@opentui/core";
import { CommandMenu } from "./command-menu";
import { useCallback, useEffect, useRef } from "react";
import { useRenderer } from "@opentui/react";
import { useCommandMenu } from "./command-menu/use-command-menu";
import type { Commands } from "./command-menu/types";
import { useToast } from "../providers/toast";
import { useKeyboardLayer } from "../providers/keyboard-layer";
import { useDialog } from "../providers/dialog";
import { useTheme } from "../providers/theme";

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
    const toast = useToast();

    const dialog = useDialog();
    const {colors} = useTheme();

    const {isTopLayer,setResponder} = useKeyboardLayer();

    const {
        showCommandMenu,
        commandQuery,
        selectedIndex,
        scrollRef,
        handleContentChange,
        resolveCommand,
        setSelectedIndex
    } = useCommandMenu();

    
    const handleTextareaContentChange = useCallback(()=>{
        const textarea = textareaRef.current;
        if(!textarea) return ;
        
        handleContentChange(textarea.plainText);
    },[handleContentChange])

    const handleSubmit = useCallback(()=>{
        console.log("submitted")
        if(disabled) return;
        const textarea = textareaRef.current;
        if(!textarea) return ;
        
        const text = textarea.plainText.trim();
        console.log("after diable",text)
        if(text.length===0) return;
        console.log('text is ',text)
        onSubmit(text);
        textarea.setText("");
    },[disabled,onSubmit])
    
    const handleCommand = useCallback((command:Commands | undefined) => {
        const textarea = textareaRef.current;
        console.log("jandle command")
        if(!textarea || !command) return;
        
        textarea.setText("");

        console.log("command action ************* ",command.action)
        
        if(command.action) {
            command.action({
                exit: () => renderer.destroy(),
                toast,
                dialog
            })
        } else {
            textarea.insertText(command.value+" ");
        }
    },[renderer])
    
    const handleCommandExecute = useCallback(
        (index:number) => {
            const command = resolveCommand(index);
            handleCommand(command);
        },[resolveCommand,handleCommand]
    );
    // useEffect(()=> {
    //     const textarea = textareaRef.current;
    //     if(!textarea) return ;

    //     textarea.onSubmit = () => {
    //         onSubmitRef.current();
    //     }
    // },[]);

    // onSubmitRef.current = ()=>{
    //     if (disabled) return ;
    //     if(showCommandMenu) {
    //         const command = resolveCommand(selectedIndex);
    //         handleCommand(command);
    //         return;
    //     }

    //     handleSubmit();
    // }

    const handleTextareaSubmit = () => {
    if (disabled) return;

    if (showCommandMenu) {
        handleCommandExecute(selectedIndex);
        return;
    }

    handleSubmit();
};

useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.onSubmit = () => {
        onSubmitRef.current();
    };
}, []);

useEffect(() => {
    setResponder("base",() => {
        if(disabled) return false;

        const textarea = textareaRef.current;
        if(textarea && textarea.plainText.length >0) {
            textarea.setText("");
            return true;
        }
        return false;
    })
    return ()=>setResponder("base",null);
},[disabled,setResponder])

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
        backgroundColor={colors.surface}
      >

        <box 
        position="relative"
        justifyContent="center"
        paddingX={2}
        paddingY={1}
        backgroundColor={colors.surface}
        width="100%"
        gap={1}>
            {
                showCommandMenu && (
                    <box
                    position="absolute"
                    bottom="100%"
                    left={0}
                    width="100%"
                    backgroundColor={colors.surface}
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
          focused = {
            !disabled && 
            (isTopLayer("base") || isTopLayer("command"))
          }
          placeholder="what you want to build"
          focusedBackgroundColor="black"
          textColor="green"
          cursorColor="green"
          onSubmit={handleTextareaSubmit}
          keyBindings={TEXT_AREA_KEYBINDINGS}
        />
        </box>
      </box>
    </box>
  );
}