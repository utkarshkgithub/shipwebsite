import { Router } from "express";
import {
  getDeploymentDetails,
  listDeployments,
  updateDeployment,
  patchDeployment,
  createDeploymentForProject,
} from "./deployments.controller.js";
const deploymentRouter = Router();

deploymentRouter.get("/", listDeployments);
deploymentRouter.post("/create", createDeploymentForProject);
deploymentRouter.get("/:id", getDeploymentDetails);
deploymentRouter.post("/update", updateDeployment);
deploymentRouter.patch("/:id", patchDeployment);

export default deploymentRouter;
