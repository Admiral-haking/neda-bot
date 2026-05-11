import { Messages } from "@/constants/messages";

export const AuthGuard = (...roles: UserRole[]) => async (ctx: Context, next: Next) => {
    try {
        const hasAccess = roles.some(x => x === ctx.user?.role)
        if (!hasAccess) {
            ctx.path = '/home';
            ctx.respond(Messages.AccessDenied);
            return;
        }
        next();
    }
    catch (err) {
        console.error(err);
    }
}