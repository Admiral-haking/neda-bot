import { Types } from "mongoose";
import { Document } from "mongoose";

export interface IIHistoryMongoose extends Document {
    _id: Types.ObjectId
    chatId: number
    messageId: number
    sender: 'me' | 'user'
    tag: string
    createdAt: Date
    updatedAt: Date
}