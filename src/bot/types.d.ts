import { Context, RawApi } from "grammy";
import { Other } from "grammy/out/core/api";
import { ReplyParameters } from "grammy/types";

export interface INedaBotContext extends Context {
    timestamp: number

    path: string

    redirect: (path: string) => any

    isAuth: boolean

    user: IUser
    groups: IGroup[]

    currentGroup: IGroup

    isAdmin: boolean

    permission: (permission: Permission) => boolean;

    respond: (text, other?: Other<RawApi>, tag?: string) => Promise<boolean>

    store: <T = Record<string, any>>(object?: T) => Promise<T>

    queryString: Record<string, string>
}