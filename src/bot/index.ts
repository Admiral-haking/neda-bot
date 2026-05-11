import { Bot } from "grammy";
import { ctxMiddleware } from "./middlewares/ctx";
import { routerMiddleware } from "./middlewares/router";
import { historyMiddleware } from "./middlewares/history";
import { guardMiddleware } from "./middlewares/gaurd";


export const bot = new Bot<Context>(process.env.TELEGRAM_BOT_TOKEN);

bot.use(historyMiddleware);

bot.use(routerMiddleware);

bot.use(ctxMiddleware);

bot.use(guardMiddleware);

export { BotRouter } from "./router";

export { AuthGuard } from "./auth"
