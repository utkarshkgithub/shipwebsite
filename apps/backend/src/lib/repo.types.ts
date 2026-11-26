import { z } from "zod";

export const installationRepoSchema = z.object({
  id: z.bigint(),
  name: z.string(),
  fullName: z.string(),
  private: z.boolean(),
  defaultBranch: z.string(),
  cloneUrl: z.string(),
  updatedAt: z.string(),
});

export const installedRepoSchema = installationRepoSchema.extend({
  installationId: z.number(),
});

export const listInstallationRepoSchema = z.array(installationRepoSchema);

export type InstallationRepoType = z.infer<typeof installationRepoSchema>;
export type InstalledRepoType = z.infer<typeof installedRepoSchema>;
