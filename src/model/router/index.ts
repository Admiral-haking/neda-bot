import { Schema, model } from "mongoose";

const RouterSchema = new Schema<IRouter>({
    chatId: {
        type: Number,
        required: true,
        index: true, // for efficient lookup by chatId
    },
    path: {
        type: String,
        required: true,
        index: true, // helpful if querying by path
    },
    lock: {
        type: Number
    },

    storage: {
        type: Schema.Types.Mixed,
        default: {}
    }
}, { timestamps: true });

// Optional: unique constraint on combination if needed
RouterSchema.index({ chatId: 1, path: 1 }, { unique: true });


const Router = model<IRouter>('Router', RouterSchema);

export default Router;
