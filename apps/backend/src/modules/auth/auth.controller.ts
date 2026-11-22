import { Request, Response } from "express";
import { fetchUserDetails } from "./auth.service.js";

export async function fetchUser(req: Request, res: Response) {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const user = await fetchUserDetails(userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.status(200).json(user);
}
