import { ConsolePosition, createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { Header } from "./components/Header";
import { Input } from "./components/Input";
import { ToastProvider } from "./providers/toast";
import { KeyboardLayerProvider } from "./providers/keyboard-layer";
import { DialogProvider } from "./providers/dialog";
import { ThemeProvider, useTheme } from "./providers/theme";

function ThemedRoot() {
  const {colors} = useTheme();
  console.log(colors.background);
   return (<box alignItems="center"
  justifyContent="center"
  backgroundColor={colors.background}
  width="100%"
  height="100%"
  gap={2}>
    <Header></Header>
    <Input onSubmit={()=>{}}></Input>
    
    </box>)
}

function App() {
  return (
    
    <ThemeProvider>
          <ToastProvider>
      <KeyboardLayerProvider>
        <DialogProvider>
          <ThemedRoot></ThemedRoot>
    </DialogProvider>
    </KeyboardLayerProvider>
    </ToastProvider>
    </ThemeProvider>

  );
}

const renderer = await createCliRenderer({
  targetFps:60,
  exitOnCtrlC:false,
  consoleOptions: {
    position: ConsolePosition.BOTTOM,
    sizePercent: 30,
    startInDebugMode: true,
  },
});
createRoot(renderer).render(<App />);

renderer.console.show();
