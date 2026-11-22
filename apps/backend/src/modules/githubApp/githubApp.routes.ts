import { Router, Request, Response } from "express"
import { createDeploymentWebhook, githubAppSetupPopupWindow, validateWebhook } from "./githubApp.controller.js";
import { env } from "../../lib/env.js";

const githubAppRouter = Router();

githubAppRouter.post("/webhook",validateWebhook,createDeploymentWebhook)

githubAppRouter.get("/setup", githubAppSetupPopupWindow);

export default githubAppRouter;
