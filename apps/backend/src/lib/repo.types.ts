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

// raw GitHub response of GET /installation/repositories
export const listInstallationRepoSchema = z.object({
  repositories: z.array(
    z.object({
      id: z.coerce.bigint(),
      name: z.string(),
      full_name: z.string(),
      private: z.boolean(),
      default_branch: z.string(),
      clone_url: z.string(),
      updated_at: z.string(),
    }),
  ),
});

export type InstallationRepoType = z.infer<typeof installationRepoSchema>;
export type InstalledRepoType = z.infer<typeof installedRepoSchema>;
