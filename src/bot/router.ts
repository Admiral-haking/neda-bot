import { InlineKeyboard } from "grammy"
import { bot } from "."
import { Messages } from "@/constants/messages"
import { Cities } from "@/constants/city"
import User from "@/model/users"

export type HandlerType = (ctx: Context, next: Next) => any

type IRouteItem = {
    text: Record<string, HandlerType[]>,
    callback: Record<string, HandlerType[]>,
    inline: Record<string, HandlerType[]>
}


type RoutingType = [string, ...HandlerType[]]


export function BotRouter() {
    const routes: IRouteItem = {
        callback: {},
        text: {},
        inline: {}
    }


    const compose = (middlewares: HandlerType[]) => {
        return (ctx: Context, next?: Next) => {
            let index = -1;
            const dispatch = (i: number): any => {
                if (i <= index) return Promise.reject(new Error("next() called multiple times"));
                index = i;
                const fn = middlewares[i] || next;
                if (!fn) return;
                return Promise.resolve(fn(ctx, () => dispatch(i + 1)));
            };
            return dispatch(0);
        };
    };

    bot.command("start", async (ctx, next) => {
        //todo: handle group joining with ref id and add user city from group info
        next();
    })

    bot.command("back", async (ctx, next) => {
        await ctx.redirect("/home")
        await ctx.store({})
        next();
    })

    bot.on(":text", (ctx, next) => {

        if (ctx.user && !ctx.user.city) {
            ctx.redirect("/city-select");
            const keyboard = new InlineKeyboard();
            let cities = Cities;

            if (ctx.message?.text && !ctx.message.text.startsWith("/start")) {
                const regex = new RegExp(ctx.message.text, 'i')
                cities = cities.filter(x => regex.test(x.name));
            }

            cities = cities.slice(0, 20);

            for (let index = 0; index < cities.length; index++) {
                const { id, name, province } = cities[index];
                keyboard.text(`${province} - ${name}`, 'route-/city-select?id='.concat(id.toString())).row()
            }
            return ctx.respond(Messages.WhereAreYouComeFrom, { reply_markup: keyboard }, "menu")
        }

        const handler = routes.text[ctx.path];
        if (handler) return compose(handler)(ctx, next);

        ctx.respond(Messages.NotFound);
    });

    bot.on("callback_query", async (ctx, next) => {

        if (ctx.path === "/city-select") {
            ctx.user.city = Number(ctx.queryString.id);
            await User.updateOne({ _id: ctx.user._id }, { $set: { city: Number(ctx.queryString.id) } })
            await ctx.redirect("/home")
        }

        const handler = routes.callback[ctx.path];
        if (handler) return compose(handler)(ctx, next);
        ctx.answerCallbackQuery({ text: Messages.NotFound });
    });

    bot.reaction(["❤‍🔥", "🥰", "👍", "💋", "👏", "💯", "🔥", "🙏", "❤"], ctx => {
        ctx.respond(Messages.ThankYou)
    })

    bot.start({ allowed_updates: ["callback_query", "message", "inline_query", "chosen_inline_result", "message_reaction"] });

    function use(router: RouterReturnType) {

        const _routes = router.routes();

        routes.text = {
            ...routes.text,
            ..._routes.text
        }
        routes.callback = {
            ...routes.callback,
            ..._routes.callback
        }
        routes.inline = {
            ...routes.inline,
            ..._routes.inline
        }

        return obj
    }

    const obj = {
        use
    }

    return obj;
}


type RouterReturnType = {
    text: ([path, ...handler]: RoutingType) => RouterReturnType
    callback: ([path, ...handler]: RoutingType) => RouterReturnType
    inline: ([path, ...handler]: RoutingType) => RouterReturnType
    routes: () => IRouteItem;
}
export function Router() {
    const routes: IRouteItem = {
        callback: {},
        text: {},
        inline: {}
    }

    const text = ([path, ...handler]: RoutingType) => {
        routes.text[path] = handler
        return obj;
    }

    const callback = ([path, ...handler]: RoutingType) => {
        routes.callback[path] = handler
        return obj;
    }

    const inline = ([path, ...handler]: RoutingType) => {
        routes.callback[path] = handler
        return obj;
    }

    const obj = {
        text,
        callback,
        inline,
        routes: () => routes
    };

    return obj
}