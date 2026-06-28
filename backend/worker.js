import { Worker } from "bullmq";
import redis from "./config/redis.js";
import { execute } from "./services/executionService.js";

const worker = new Worker(
    "executionQueue",
    async (job) => {
        console.log("📥 Job received:", job.id);

        const req = {
            body: job.data.body,
        };

        let result = null;

        const res = {
            status: (statusCode) => ({
                json: (data) => {
                    result = { statusCode, ...data };
                }
            })
        };

        await execute(req, res, job.data.body.language);

        console.log("✅ Execution Result:", result);

        return result;
    },
    {
        connection: redis,
    }
);

console.log("Worker Started");