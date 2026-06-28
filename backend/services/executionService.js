import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { exec } from "child_process";
import util from "util";
const execPromise = util.promisify(exec);
const executeCode = async (req, res, { image, filename, command }) => {
    let folderPath = null;
    try {
        const { code, input = "" } = req.body;
        if (!code) {
            return res.status(400).json({
                success: false,
                error: "Code is required"
            });
        }
        const id = randomUUID();
        folderPath = path.resolve("temp", id);
        await fs.mkdir(folderPath, { recursive: true });
        await fs.writeFile(path.join(folderPath, filename), code);
        await fs.writeFile(path.join(folderPath, "input.txt"), input);
        const dockerCommand = `docker run --rm \
--memory=256m \
--cpus=1 \
--network none \
-w /app \
-v "${folderPath}:/app" \
${image} \
bash -c "${command}"`;
        const { stdout, stderr } = await execPromise(dockerCommand, {
            timeout: 5000
        });
        return res.status(200).json({
            success: true,
            output: stdout,
            error: stderr
        });
    } catch (err) {
        return res.status(400).json({
            success: false,
            error: err.stderr || err.message
        });
    } finally {
        if (folderPath) {
            await fs.rm(folderPath, {
                recursive: true,
                force: true
            });
        }
    }
};
const executeCpp = (req, res) =>
    executeCode(req, res, {
        image: "cpp-runner",
        filename: "main.cpp",
        command: "g++ main.cpp -o main && ./main < input.txt"
    });
const executeJava = (req, res) =>
    executeCode(req, res, {
        image: "java-runner",
        filename: "Main.java",
        command: "javac Main.java && java Main < input.txt"
    });
const executePython = (req, res) =>
    executeCode(req, res, {
        image: "python-runner",
        filename: "main.py",
        command: "python3 main.py < input.txt"
    });
const executeJs = (req, res) =>
    executeCode(req, res, {
        image: "js-runner",
        filename: "main.js",
        command: "node main.js < input.txt"
    });
const execute = async (req, res, language) => {
    switch (language) {
        case "cpp":
            return await executeCpp(req, res);
        case "java":
            return await executeJava(req, res);
        case "python":
            return await executePython(req, res);
        case "js":
            return await executeJs(req, res);
        default:
            return res.status(400).json({
                error: "Invalid Language"
            });
    }
};
export {
    execute,
    executeCpp,
    executeJava,
    executePython,
    executeJs
};