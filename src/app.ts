import { mongodb } from "./model"
import { BotRouter } from "./bot"
import { HomeModule } from "./handlers/home";
import { UsersModule } from "./handlers/users";
import { GroupsModule } from "./handlers/groups";
import { JoinModule } from "./handlers/join";
import { FollowsModule } from "./handlers/follows";
import { ReportsModule } from "./handlers/reports";
import { HelpModule } from "./handlers/help";

mongodb();


BotRouter()
    .use(HomeModule)
    .use(UsersModule)
    .use(GroupsModule)
    .use(JoinModule)
    .use(FollowsModule)
    .use(ReportsModule)
    .use(HelpModule)

