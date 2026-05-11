import { Messages } from "@/constants/messages";
import { InlineKeyboard } from "grammy";

export function backButton(keyboard: InlineKeyboard, tag?: string) {
    if (!tag) return keyboard.text(Messages.MainMenuButton, 'route-/home')
    keyboard.text(Messages.MainMenuButton, `route-/home?tag=${tag}`)
}