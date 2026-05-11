import { AuthGuard } from "@/bot";
import { DEVELOPER_ID } from "@/constants/developer-id";
import { Messages } from "@/constants/messages"
import User from "@/model/users"
import { backButton } from "@/utils/back-button";
import { paginate } from "@/utils/pagination";
import { InlineKeyboard } from "grammy"

export const UsersMenu: BotRoute = [
    "/users",

    AuthGuard('boss'),

    async ctx => {

        const callbackData = ctx.callbackQuery?.data || "";

        const search = ctx.message?.text || "";

        const page = isNaN(Number(callbackData)) ? 1 : Number(callbackData);

        const query: Record<any, any> = {};

        if (ctx.user.id !== DEVELOPER_ID) {
            query.city === ctx.user.city;
        }

        if (search) {
            const regex = new RegExp(search.substring(0, 13), 'i');
            query.$or = [
                {
                    name: regex
                },
                {
                    username: regex
                }
            ]
        }

        const { data, pagination } = await paginate(User, { page, query })

        const keyboard = new InlineKeyboard();

        data.forEach((item, i) => {
            keyboard.text(`${item.name} ${item.username ? `(@${item.username})` : ''}`, `route-/user?id=${item.id}`)

            if (i % 2) {
                keyboard.row()
            }
        })

        keyboard.row()

        if (pagination.hasPreviousPage)
            keyboard.text("⬅️ قبلی", `${pagination.currentPage - 1}`)

        if (pagination.hasNextPage)
            keyboard.text("➡️ بعدی", `${pagination.currentPage + 1}`)


        keyboard.row()

        if (search)
            keyboard
                .row()
                .text(Messages.Back, "route-/users")

        backButton(keyboard, "menu")

        ctx.respond(
            search ?
                Messages.UsersMainSearch.concat(" ", search) :
                Messages.UsersMainMessage,
            {
                reply_markup: keyboard
            },
            "menu")
    }
]