import crypto from "crypto";
import Key from "../models/Key.js";

const generateKey = async (req, res) => {
    try {
        const ky = crypto.randomBytes(32).toString("hex");
        const nky = new Key({ key: ky });
        await nky.save();
        res.json({ key: ky });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export { generateKey };