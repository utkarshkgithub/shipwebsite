import { Router } from "express";
import { githubRouter } from "../github/github.routes.js";
import { authMiddlewareJWT } from "../../middleware/auth.middleware.js";
import { env } from "../../lib/env.js";
import {
  oauthStateCookieOptions,
  sessionCookieOptions,
} from "../../utils/cookie.utils.js";
import { fetchUser } from "./auth.controller.js";

const authrouter = Router();

authrouter.use("/github", githubRouter);
authrouter.use("/health", authMiddlewareJWT, (req, res) => {
  res.status(200).json({
    status: "ok",
    env: env.NODE_ENV,
  });
});

authrouter.get("/me", authMiddlewareJWT,fetchUser);

authrouter.post("/logout", (_req, res) => {
  res.clearCookie("token", sessionCookieOptions);
  res.clearCookie("github_oauth_state", oauthStateCookieOptions);
  res.status(204).end();
});

export default authrouter;
