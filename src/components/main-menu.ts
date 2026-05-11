import { Messages } from "@/constants/messages";
import { Permission } from "@/constants/permissions";
import { InlineKeyboard } from "grammy";

export async function MainMenu(ctx: Context) {
    try {

        const starter = !ctx.groups?.length && ((ctx.user?.role || "member") === "member");
        const message = (starter ? Messages.MainMenuStarter : Messages.MainMenu)
            .replace("__NAME__", ctx.user?.name || ctx.from?.first_name || "")
            .replace("__DATE__", `took ${Date.now() - ctx.timestamp}ms to respond.`);

        ctx.redirect("/home")

        const keyboard = new InlineKeyboard()

        if (ctx.currentGroup) {
            keyboard
                .text(Messages.MainMenuFollowUpButton, "route-/follows")
                .text(Messages.MainMenuReportButton, "route-/reports")
                .row()
        }

        if (ctx.groups?.length) {
            keyboard
                .text(Messages.MainMenuSelectDepartmentButton, "route-/groups/select")
        }


        keyboard
            .text(Messages.MainMenuJoinButton, "route-/join")
            .text(Messages.MainMenuHelp, "route-/help")
            .row()

        if (ctx.currentGroup && ctx.isAdmin) {
            keyboard
                .text(Messages.MainMenuGetLinkButton, "route-/group/get-link")
                .text(Messages.MainMenuRevokeLinkButton, "route-/group/revoke-link")
                .row()
        }

        if (ctx.user?.role === 'boss') {
            keyboard
                .text(Messages.MainMenuUsersButton, "route-/users")
                .text(Messages.MainMenuDepartmentButton, "route-/groups")
                .row()
        }

        if (ctx.permission?.(Permission.CreateGroup)) {
            keyboard
                .text(Messages.MainMenuCreateDepartment, "route-/groups/create")
                .row()
        }


        await ctx.respond(message, {
            reply_markup: keyboard
        }, ctx.queryString?.tag || "menu")

    }
    catch (err) {
        console.error(err);
    }
}