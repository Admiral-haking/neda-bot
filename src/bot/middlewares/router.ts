import { Messages } from "@/constants/messages";
import Router from "@/model/router";
import { parseUrl } from "@/utils/router";
import { Middleware } from "grammy";

export const routerMiddleware: Middleware<Context> = async (ctx, next) => {
    try {

        const chatId = ctx.chatId;
        ctx.queryString = {};
        ctx.redirect = async (path: string) => {
            await Router.updateOne({ chatId }, { $set: { path } });
            ctx.path = path;
        }

        ctx.store = async (storage) => {
            try {
                if (storage) {
                    const object = await Router.findOneAndUpdate({ chatId }, { $set: { storage } });
                    return (object?.storage || {}) as any;
                }
                const object = await Router.findOne({ chatId });
                return (object?.storage || {}) as any;
            }
            catch {
                return {};
            }
        }

        let router = await Router.findOne({ chatId });

        if (!router) {
            ctx.path = "/home"
            router = await Router.create({ chatId, path: ctx.path });
        }

        ctx.path = router.path

        const data = ctx.callbackQuery?.data || ""
        if (data) {
            ctx.answerCallbackQuery("یه لحظه صبر کن! الان...").catch(() => null);
            if (data.startsWith("route-/")) {
                const pathname = data.replace("route-", "");
                const { path, query } = parseUrl(pathname);
                ctx.queryString = query;
                ctx.redirect(path);
                return next();
            }
        }


        if (router && router.lock && router.lock > Date.now())
            return ctx.reply(Messages.PleaseWait);


        next();
    }
    catch (err) {
        console.error(err);
    }
}