import redis from "../config/redis.js";
import Execution from "../models/Execution.js";
import Key from "../models/Key.js";
import { execute } from "../services/executionService.js";
import { queue, queueEvents } from "../queue.js";
// const executeController = async (req, res) => {
//     const { language } = req.body;
//     return await execute(req, res, language);
// };

const DAILY_LIMIT = 50;

const mlr = async (req, res) => {
    try {
        const { apikey, language } = req.body;
        if (!apikey || !language) {
            return res.status(400).json({
                error: "Please provide all the details"
            });
        }
        const key = await Key.findOne({ key: apikey });
        if (!key) {
            return res.status(401).json({
                error: "Invalid API Key"
            });
        }
        const redisKey = `usage:${apikey}`;
        const count = await redis.incr(redisKey);
        if (count === 1) {
            await redis.expire(redisKey, 86400);
        }
        if (count > DAILY_LIMIT) {
            return res.status(429).json({
                error: "Daily limit exceeded"
            })
        }
        console.log(`API Key${apikey} has made ${count} requests today`);
        const job = await queue.add("execute-code", {
            body: req.body,
        });

        const result = await job.waitUntilFinished(queueEvents);

        return res.status(result.statusCode).json(result);

    }
    catch (error) {

        return res.status(500).json({
            error: error.message
        });
    }
};

export {
    // executeController,
    mlr
};