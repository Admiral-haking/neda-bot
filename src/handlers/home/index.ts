import { Router } from "@/bot/router";
import { HomeMenu } from "./components/menu";

export const HomeModule = Router()
    .text(HomeMenu)
    .callback(HomeMenu)