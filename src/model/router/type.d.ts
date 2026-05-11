import { Document, Types } from "mongoose";

export interface IRouterMongoose extends Document {
    _id: Types.ObjectId
    chatId: number
    path: string
    lock?: number

    storage: Record<string, any>
}