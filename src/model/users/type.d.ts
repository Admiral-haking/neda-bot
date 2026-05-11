import { Document, Types } from "mongoose";

export type UserTypeMongoose = 'servant' | 'member' | 'boss'
export interface IUserMongoose extends Document {
    _id: Types.ObjectId;

    id: number

    name: string
    role: UserTypeMongoose

    username?: string

    lastCheck: Date

    status: boolean

    currentGroup?: Types.ObjectId

    city: number
}