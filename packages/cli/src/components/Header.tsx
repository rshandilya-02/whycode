import { TextAttributes } from "@opentui/core";


export function Header() {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
  <box
    flexDirection="row"
    justifyContent="space-between"
    alignItems="center"
    gap={1}
  >
    <ascii-font font="tiny" text="why" color="white" />
    <ascii-font font="grid" text="Code" color="green" />
  </box>

  
</box>
  );
}


