import { Schema, model } from "mongoose";

const HistorySchema = new Schema<IHistory>({
    chatId: {
        type: Number,
        required: true,
        index: true, // useful for retrieving messages per chat
    },
    messageId: {
        type: Number,
        required: true,
        index: true, // helps with message ordering and lookup
    },
    sender: {
        type: String,
        enum: ['me', 'user'],
        required: true,
        index: true, // allows filtering by sender
    },
    tag: {
        type: String,
    },
}, { timestamps: true });

const History = model<IHistory>('History', HistorySchema);

export default History;
