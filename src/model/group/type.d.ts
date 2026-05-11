import { Document, Types } from "mongoose";

export interface IGroupMongoose extends Document {
    _id: Types.ObjectId;

    name: string

    members: Types.ObjectId[]

    admins: Types.ObjectId[]

    status: boolean

    parentId?: Types.ObjectId

    code: string

    city: number
}