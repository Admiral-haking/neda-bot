import { Schema, model } from "mongoose";

const UserSchema = new Schema<IUser>({
    id: {
        type: Number,
        required: true,
        unique: true, // index to enforce uniqueness
        index: true,
    },
    name: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['servant', 'member', 'boss'],
        required: true,
        index: true, // useful for querying by role
    },
    lastCheck: {
        type: Date,
        required: true,
    },
    username: {
        type: String,
        sparse: true,
        unique: true,
        index: true,
        lowercase: true
    },
    status: {
        type: Boolean,
        default: true
    },
    currentGroup: {
        type: Schema.Types.ObjectId,
        ref: "Group",
    },
    city: {
        type: Number,
    },
});

// Compound index example (optional)
// e.g., for faster lookup by role and lastCheck
UserSchema.index({ role: 1, lastCheck: -1 });

const User = model<IUser>('User', UserSchema);

export default User;
