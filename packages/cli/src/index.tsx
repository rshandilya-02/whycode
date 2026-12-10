import { ConsolePosition, createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { Header } from "./components/Header";
import { Input } from "./components/Input";

function App() {
  return (
    <box>
    <Header></Header>
    <Input onSubmit={()=>{}}></Input>
    
    </box>

  );
}

const renderer = await createCliRenderer({
  consoleOptions: {
    position: ConsolePosition.BOTTOM,
    sizePercent: 30,
    startInDebugMode: true,
  },
});
createRoot(renderer).render(<App />);

renderer.console.show();
