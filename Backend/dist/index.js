import express from "express";
import jwt from "jsonwebtoken";
import { LinkModel, UserModel, contentModel } from "./db.js";
import { userMiddleWare } from "./middleware.js";
import { JWT_PASSWORD } from "./config.js";
import { random } from "./utils.js";
import cors from "cors";
const app = express();
//.d.ts
app.use(express.json());
app.use(cors());
app.get("/health", (req, res) => {
    res.json({
        Status: "Good"
    });
});
app.post("/api/v1/signup", async (req, res) => {
    // zod validation
    // hash the password
    const username = req.body.username;
    const password = req.body.password;
    try {
        await UserModel.create({
            username: username,
            password: password,
        });
        res.json({
            message: "User Signed up",
        });
    }
    catch (e) {
        res.status(411).json({
            message: "Username is already taken"
        });
    }
});
app.use(express.json());
app.post("/api/v1/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    try {
        const existingUser = await UserModel.findOne({
            username: username,
            password: password,
        });
        if (existingUser) {
            const token = jwt.sign({
                id: existingUser._id
            }, JWT_PASSWORD);
            res.json({
                token
            });
        }
        else {
            res.status(403).json({
                message: "Wrong Credentials"
            });
        }
    }
    catch (e) {
        res.status(500).json({
            message: "Server error"
        });
    }
});
app.post("/api/v1/content", userMiddleWare, async (req, res) => {
    const title = req.body.title;
    const link = req.body.link;
    const type = req.body.type;
    await contentModel.create({
        title,
        link,
        type,
        //@ts-ignore
        userId: req.userId,
        tags: []
    });
    return res.json({
        message: "Content added"
    });
});
app.get("/api/v1/content", userMiddleWare, async (req, res) => {
    //@ts-ignore
    const userId = req.userId;
    const content = await contentModel.find({
        userId: userId
    }).populate("userId", "username");
    res.json({
        content
    });
});
app.delete("/api/v1/content", userMiddleWare, async (req, res) => {
    const contentId = req.body.contentId;
    await contentModel.deleteMany({
        contentId,
        // @ts-ignore
        userId: req.userId
    });
    res.json({
        message: "Deleted"
    });
});
app.post("/api/v1/brain/share", userMiddleWare, async (req, res) => {
    const share = req.body.share;
    if (share) {
        const hash = random(10);
        const existingLink = await LinkModel.findOne({
            //@ts-ignore
            userId: req.userId
        });
        if (existingLink) {
            return res.json({
                hash: existingLink.hash
            });
        }
        await LinkModel.create({
            //@ts-ignore
            userId: req.userId,
            hash: hash
        });
        return res.json({
            hash: "/share/" + hash
        });
    }
    else {
        await LinkModel.deleteOne({
            //@ts-ignore
            userId: req.userId
        });
        return res.json({
            message: "Sharable Link Disabled"
        });
    }
    return res.json({
        message: "Sharable Link enabled"
    });
});
app.get("/api/v1/brain/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;
    const link = await LinkModel.findOne({
        hash
    });
    if (!link) {
        res.status(411).json({
            message: "Sorry can't find the Link"
        });
        return;
    }
    const content = await contentModel.find({
        userId: link.userId
    });
    const user = await UserModel.findOne({
        _id: link.userId
    });
    if (!user) {
        res.status(411).json({
            message: "user not found, error should ideally not happen"
        });
        return;
    }
    res.json({
        //@ts-ignore
        username: user.username,
        content: content
    });
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
//# sourceMappingURL=index.js.map