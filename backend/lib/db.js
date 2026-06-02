import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

const localMongo = "mongodb://127.0.0.1:27017/ecommerce";

export const connectDB = async () => {
	const uri = process.env.MONGO_URI || localMongo;

	try {
		const conn = await mongoose.connect(uri);
		console.log(`MongoDB connected: ${conn.connection.host}`);
		return;
	} catch (error) {
		console.error(`Error connecting to MongoDB (${uri}):`, error.message);
		if (uri !== localMongo) {
			console.warn("Retrying connection with local MongoDB fallback...");
			try {
				const conn = await mongoose.connect(localMongo);
				console.log(`MongoDB connected: ${conn.connection.host}`);
				return;
			} catch (localError) {
				console.error("Local MongoDB fallback failed:", localError.message);
			}
		}

		console.warn("Starting in-memory MongoDB for local development...");
		const memoryServer = await MongoMemoryServer.create();
		const memoryUri = memoryServer.getUri();
		const conn = await mongoose.connect(memoryUri);
		console.log(`MongoDB connected: ${conn.connection.host} (in-memory)`);
	}
};
