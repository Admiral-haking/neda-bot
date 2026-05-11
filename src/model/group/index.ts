import { generateCode } from "@/utils/national-code";
import { Schema, model } from "mongoose";

const GroupSchema = new Schema<IGroup>({
    name: {
        type: String,
        required: true,
        unique: true,
        index: true, // useful for fast lookup by group name
    },
    members: [
        {
            type: Schema.Types.ObjectId,
            ref: "User",
            index: true, // enables queries like "groups a user is part of"
        },
    ],
    admins: [
        {
            type: Schema.Types.ObjectId,
            ref: "User",
            index: true, // enables queries like "groups a user admins"
        },
    ],
    status: {
        type: Boolean,
        default: true
    },
    parentId: {
        type: Schema.Types.ObjectId,
        ref: "Group",
        index: true, // enables queries like "groups a user admins"
    },
    code: {
        type: String,
        sparse: true,
        unique: true,
        default: generateCode
    },
    city: {
        type: Number,
        required: true
    },
});

// Compound index example: groups where a user is both a member and an admin
GroupSchema.index({ members: 1, admins: 1 });

const Group = model<IGroup>('Group', GroupSchema);

export default Group;
