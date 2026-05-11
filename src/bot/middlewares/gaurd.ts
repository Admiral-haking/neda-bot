import { Messages } from "@/constants/messages";
import { Middleware } from "grammy";

export const guardMiddleware: Middleware<Context> = async (ctx, next) => {
    try {
        if (ctx.user && !ctx.user?.status) return ctx.reply(Messages.Locked)
        next();
    }
    catch (err) {
        console.error(err);
    }
}