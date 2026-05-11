import { HandlerType } from "@/bot/router";
import { INedaBotContext } from "@/bot/types";
import { IGroupMongoose } from "@/model/group/type";
import { IIHistoryMongoose } from "@/model/history/type";
import { IRouterMongoose } from "@/model/router/type";
import { IUserMongoose, UserTypeMongoose } from "@/model/users/type";
import { NextFunction } from "grammy";

// src/types/global.d.ts
export { };

declare global {


    namespace NodeJS {
        interface ProcessEnv {
            NODE_ENV: 'development' | 'production';

            DEEPSEEK_API: string
            DEEPSEEK_KEY: string

            MONGO_URI: string
            MONGO_USER: string
            MONGO_PASSWORD: string
            MONGO_REPLICA: string

            TELEGRAM_BOT_TOKEN: string
        }
    }

    type Context = INedaBotContext;
    type Next = NextFunction

    type IUser = IUserMongoose;
    type UserRole = UserTypeMongoose
    type IGroup = IGroupMongoose;
    type IRouter = IRouterMongoose;
    type IHistory = IIHistoryMongoose;

    type BotHandlerType = HandlerType;
    type BotHandlersType = HandlerType[];
    type BotRoute = [string, ...HandlerType[]]
}

