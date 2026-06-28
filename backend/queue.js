import { Queue, QueueEvents } from "bullmq";
import redis from "./config/redis.js";
export const queue = new Queue("executionQueue", {
    connection: redis,
});

export const queueEvents = new QueueEvents("executionQueue", {
    connection: redis,
});