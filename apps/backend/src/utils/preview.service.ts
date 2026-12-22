// previews.service.ts
import { prisma } from "../lib/prisma.js";
import { env } from "../lib/env.js";
import { logger } from "../lib/logger.js";

export async function generateProjectPreview(projectId: number, deploymentId: number) {
  try {
    const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: {
      id: true,
      previewUrl: true,
      deployments: {
        orderBy: { id: "desc" },
        take: 1,
        select: { id: true, slug: true },
      },
    },
  });

  if (!project) return;

  // stale deployment check
  const latestDeployment = project.deployments[0];
  if (latestDeployment?.id !== deploymentId) return;

  const siteUrl =
  `https://${latestDeployment.slug}.deploy.shipwebsite.tech`;

  const microlinkUrl =
    `https://api.microlink.io?url=${encodeURIComponent(siteUrl)}` +
    `&screenshot=true&meta=false`;

  const res = await fetch(microlinkUrl);
  if (!res.ok) return;

  const json = await res.json();
  const previewUrl = json?.data?.screenshot?.url;

  if (!previewUrl) return;

  await prisma.project.update({
    where: { id: projectId },
    data: { previewUrl },
  });
  } catch (err) {
    logger.error({ err, projectId, deploymentId }, "Preview generation failed");
  }
}