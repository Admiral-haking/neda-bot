import History from "@/model/history";
import { Middleware } from "grammy";

export const historyMiddleware: Middleware<Context> = async (ctx, next) => {
    try {

        ctx.timestamp = Date.now();

        if (ctx.message?.text && ctx.chat?.type === 'private' && ctx.message.text !== '/start') {
            ctx.deleteMessage();
        }

        const chatId = ctx.chatId;

        if (chatId) {
            ctx.api.sendChatAction(chatId, "typing")
        }

        ctx.respond = async (txt, other, tag) => {
            try {
                try {
                    if (tag && chatId) {
                        const lastMessage = await History.findOne({ chatId: chatId, sender: "me", createdAt: { $gte: new Date(Date.now() - (1e3 * 60 * 60 * 24)) } }).sort({ createdAt: -1 }).exec();
                        const lastTagMessage = await History.findOne({ chatId: chatId, tag, sender: "me", createdAt: { $gte: new Date(Date.now() - (1e3 * 60 * 60 * 24)) } }).sort({ createdAt: -1 }).exec();
                        if (lastMessage && lastTagMessage) {
                            if (lastMessage._id.equals(lastTagMessage._id)) {
                                await ctx.api.editMessageText(lastMessage.chatId, lastMessage.messageId, txt, other);
                                return true;
                            }
                            else {
                                await ctx.api.deleteMessage(lastMessage.chatId, lastTagMessage.messageId);
                            }
                        }
                    }
                }
                catch (err) {
                    console.error(err);
                }

                const { message_id } = await ctx.reply(txt, other);

                await History.create({
                    chatId,
                    messageId: message_id,
                    sender: "me",
                    tag
                })

                return true;
            }
            catch (err) {
                console.error(err);

                return false;
            }
        }

        next()
    }
    catch (err) {
        console.error("history middleware: ", err);
    }
}