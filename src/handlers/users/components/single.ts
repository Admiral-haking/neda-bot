import { AuthGuard } from "@/bot";
import { Messages } from "@/constants/messages"
import Group from "@/model/group";
import User from "@/model/users"
import { backButton } from "@/utils/back-button";
import { dateToPassed } from "@/utils/date";
import { html } from "@/utils/message-html";
import { InlineKeyboard } from "grammy";

export const UserSingleMenu: BotRoute = [
    "/user",

    AuthGuard('boss'),

    async (ctx, next) => {
        if (!ctx.queryString.id) return ctx.reply(Messages.NotFound)

        const { id, status, role } = ctx.queryString;

        if (!status && !role) return next();

        const $set: Record<string, any> = {};

        if (status) $set.status = status === 'true';

        if (role) $set.role = role;

        await User.updateOne({ id }, { $set });

        next()
    },

    async ctx => {
        const user = await User.findOne({ id: ctx.queryString.id });

        if (!user) return ctx.reply(Messages.NotFound)

        const message = html()

            .bold(`😍 ${user.name}`)
            .line()
            .line()

        if (user.username)
            message
                .text(`https://t.me/${user.username} | @${user.username}`)
                .line()
                .line()

        message
            .text(`🔑 ${Messages.Role}: ${Messages[user.role]}`)
            .line()
            .line()
            .text(`🕗 ${Messages.LastCheck}: ${dateToPassed(user.lastCheck)}`)
            .line()
            .line()
            .text(`♥️ ${Messages.Status}: ${user.status ? "✅" : "❌"} ${user.status ? Messages.Active : Messages.Non_Active}`)
            .line()
            .line()

        const groups = await Group.find({ members: { $in: [user._id] } });
        const current = user.currentGroup && groups.find(x => x._id.equals(user.currentGroup))

        if (current) {
            message
                .text(`💒 ${Messages.CurrentGroup}: `)
                .bold(current.name)
                .line()
                .line()
        }

        if (groups.length) {
            message
                .text(`🏛 ${Messages.Groups}: `)
                .pre("text", groups.map(x => x.name).join("\n"))
                .line()
        }


        const keyboard = new InlineKeyboard()
            .text(
                user.status ? `❌ ${Messages.Disable}` : `✅ ${Messages.Enable}`,
                `route-/user?id=${user.id}&status=${!user.status}`,
            )
            .row();

        if (user.role !== 'member')
            keyboard
                .text(Messages.DowngradeToMember, `route-/user?id=${user.id}&role=member`);


        if (user.role !== 'servant')
            keyboard
                .text(Messages.ApproveToServant, `route-/user?id=${user.id}&role=servant`);


        if (user.role !== 'boss')
            keyboard
                .text(Messages.ApproveToBoss, `route-/user?id=${user.id}&role=boss`);

        keyboard
            .row()
            .text(Messages.ConnectToOldAccount, `route-/user-merge?id=${user.id}`)

        keyboard
            .row()
            .text(Messages.Back, "route-/users")

        backButton(keyboard, "menu");

        ctx.respond(message.output(), { parse_mode: 'HTML', reply_markup: keyboard }, "menu")
    }
]