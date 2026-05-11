import mongoose from "mongoose";

export async function mongodb() {
    await mongoose.connect(process.env.MONGO_URI, {
        maxPoolSize: 200,
        appName: 'sharohil-bot',
        authSource: 'admin',
        dbName: 'neda',
        replicaSet: process.env.MONGO_REPLICA,
        readPreference: 'primary',
        auth: process.env.MONGO_USER
            ? {
                username: process.env.MONGO_USER,
                password: process.env.MONGO_PASSWORD,
            }
            : undefined,
    });

    console.log("mongoose connected to " + process.env.MONGO_URI);
}