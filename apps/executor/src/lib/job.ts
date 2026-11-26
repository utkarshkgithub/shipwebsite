import { z } from "zod";

export const DeploymentSchema = z.object({
  deploymentId: z.int(),
  commitHash: z.string(),
  slug: z.uuid(),
  repoUrl: z.url(),
  rootDir: z.string(),
  installCmd: z.string(),
  buildCmd: z.string(),
  outputDir: z.string(),
  framework: z.string().nullable(),
  envVars: z.record(z.string(), z.string()).optional(),
});

export type Job = z.infer<typeof DeploymentSchema>;
