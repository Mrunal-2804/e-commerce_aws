import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const redisUrl = process.env.UPSTASH_REDIS_URL?.trim();

class InMemoryRedis {
	constructor() {
		this.store = new Map();
	}

	async get(key) {
		const entry = this.store.get(key);
		if (!entry) return null;
		if (entry.expiresAt && Date.now() > entry.expiresAt) {
			this.store.delete(key);
			return null;
		}
		return entry.value;
	}

	async set(key, value, ...args) {
		let expiresAt = null;
		for (let i = 0; i < args.length; i += 2) {
			if (args[i] === "EX" && args[i + 1]) {
				expiresAt = Date.now() + Number(args[i + 1]) * 1000;
			}
		}
		this.store.set(key, { value, expiresAt });
		return "OK";
	}

	async del(key) {
		return this.store.delete(key) ? 1 : 0;
	}
}

export const redis = redisUrl ? new Redis(redisUrl) : new InMemoryRedis();

if (!redisUrl) {
	console.warn(
		"UPSTASH_REDIS_URL is not defined. Using in-memory Redis fallback for tokens and cache. Data will not persist after restart."
	);
}
