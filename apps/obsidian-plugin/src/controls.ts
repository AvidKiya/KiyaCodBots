import * as iconShapes from "@kiyahub/brand/icons";
import { addIcon, type Plugin, removeIcon, setIcon } from "obsidian";

export const CHAT_ICON = "kiyahub-chat";

const icons = {
  [CHAT_ICON]: iconShapes.MessagesSquare,
  "kiyahub-copy": iconShapes.Copy,
  "kiyahub-refresh": iconShapes.RefreshCw,
  "kiyahub-sign-out": iconShapes.LogOut,
  "kiyahub-remove": iconShapes.X,
  "kiyahub-send": iconShapes.ArrowUp,
  "kiyahub-sending": iconShapes.Ellipsis,
};

export function registerIcons(plugin: Plugin): void {
  const ns = "http://www.w3.org/2000/svg";
  for (const [id, shapes] of Object.entries(icons)) {
    const group = document.createElementNS(ns, "g");
    group.setAttribute("transform", "scale(5)");
    group.setAttribute("fill", "none");
    group.setAttribute("stroke", "currentColor");
    group.setAttribute("stroke-width", "1.65");
    group.setAttribute("stroke-linecap", "round");
    group.setAttribute("stroke-linejoin", "round");
    for (const [tag, attributes] of shapes) {
      const shape = document.createElementNS(ns, tag);
      for (const [key, value] of Object.entries(attributes)) shape.setAttribute(key, value);
      group.append(shape);
    }
    addIcon(id, group.outerHTML);
    plugin.register(() => removeIcon(id));
  }
}

export function iconButton(
  parent: HTMLElement,
  icon: keyof typeof icons,
  label: string,
  click: () => void,
): HTMLButtonElement {
  const button = parent.createEl("button", {
    cls: "clickable-icon",
    attr: { type: "button", "aria-label": label, title: label },
  });
  setIcon(button, icon);
  button.onclick = click;
  return button;
}

export function select(parent: HTMLElement, label: string, change: (id: string) => void): HTMLSelectElement {
  const input = parent.createEl("select", { cls: "dropdown", attr: { "aria-label": label } });
  input.onchange = () => change(input.value);
  return input;
}
