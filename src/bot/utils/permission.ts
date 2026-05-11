import { Permission } from "@/constants/permissions";

export function permissionForUser(user: IUser, group?: IGroup) {
    return (permission: Permission) => {

        if (user.role === 'boss') return true;

        switch (permission) {
            case Permission.CreateGroup:
                return user.role === 'servant';

            case Permission.ManageGroup:
                return !!group?.admins.some(x => x.equals(user._id));

            case Permission.CreateReport:
                return user.role === 'servant' && !!group;

            case Permission.ManageReport:
                return !!group?.admins.some(x => x.equals(user._id));

            case Permission.Form:
                return user.role === 'servant'

            default: return false;
        }
    }
}