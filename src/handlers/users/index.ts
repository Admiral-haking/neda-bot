import { Router } from "@/bot/router";
import { UsersMenu } from "./components/main";
import { UserSingleMenu } from "./components/single";
import { UsersMerge } from "./components/merge";

export const UsersModule = Router()
    .callback(UsersMenu)
    .text(UsersMenu)
    .callback(UserSingleMenu)
    .callback(UsersMerge)
    .text(UsersMerge)