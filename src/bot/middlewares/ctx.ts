import Group from "@/model/group";
import User from "@/model/users";
import { Middleware } from "grammy";
import { permissionForUser } from "../utils/permission";

export const ctxMiddleware: Middleware<Context> = async (ctx, next) => {
    try {

        ctx.isAuth = false;

        const id = ctx.from?.id;

        let user = await User.findOne({ id });


        if (!user) {
            user = await User.create({
                name: `${ctx.from?.first_name} ${ctx.from?.last_name || ""}`.trim(),
                role: 'member',
                username: ctx.from?.username,
                status: true,
                lastCheck: new Date(),
                id: ctx.from?.id
            })
        }

        ctx.isAuth = true;

        ctx.user = user;

        const groups = await Group.find({ members: { $in: [user._id] } });

        ctx.groups = groups;

        if (user.currentGroup) {
            const currentGroup = await Group.findById(user.currentGroup);
            if (currentGroup)
                ctx.currentGroup = currentGroup;
        }

        ctx.isAdmin = false;

        if (ctx.currentGroup) {
            ctx.isAdmin = ctx.currentGroup.admins.some(x => x.equals(user._id))
        }

        user.lastCheck = new Date();

        if (!!ctx.from?.username && user.username !== ctx.from?.username) {
            user.username = ctx.from.username;
        }

        if (`${ctx.from?.first_name} ${ctx.from?.last_name || ""}`.trim() !== user.name)
            user.name = `${ctx.from?.first_name} ${ctx.from?.last_name || ""}`.trim();

        user.save();


        ctx.permission = permissionForUser(user, ctx.currentGroup)

        next();
    }
    catch (err) {
        console.error(err);
    }
}