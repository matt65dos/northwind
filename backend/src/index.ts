// @ts-ignore
import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";
import { clerkWebhookHandler } from "./webhooks/clerk";
import { getEnv } from "./lib/env";

const env = getEnv();
const app = express();

const rawJSON = express.raw({ type: "application/json", limit: "1mb" });

// it's important that you don't parse the webhook event data, it should be in the raw format
app.post("/webhooks/clerk", rawJSON, (req, res) => {
	clerkWebhookHandler(req,res);
});

app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());



app.listen(env.PORT, () => console.log("Server is running on port", env.PORT));