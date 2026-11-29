import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { QUEUE_NAMES, QueueName, queueService } from "./queue.service";
import { resolveTenantId } from "../tenants/tenants.service";

const enqueueSchema = z.object({
  jobName: z.string().min(1).max(80).default("manual-job"),
  data: z.record(z.any()).default({}),
  delayMs: z.number().int().min(0).max(86_400_000).optional(),
  attempts: z.number().int().min(1).max(10).optional(),
});

function isValidQueueName(name: string): name is QueueName {
  return (QUEUE_NAMES as readonly string[]).includes(name);
}

export const queuesRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Estado global de todas las colas (BullMQ / Redis o fallback local)
  fastify.get("/queues/status", async (_request, reply) => {
    const data = await queueService.getStatus();
    return reply.send({ success: true, data });
  });

  // 2. Listar trabajos recientes de una cola
  fastify.get("/queues/:name/jobs", async (request, reply) => {
    const { name } = request.params as { name: string };
    if (!isValidQueueName(name)) {
      return reply.status(400).send({
        success: false,
        message: `Cola inválida. Disponibles: ${QUEUE_NAMES.join(", ")}`,
      });
    }
    const q = (request.query || {}) as { limit?: string };
    const limit = Math.min(100, Math.max(1, Number(q.limit || 30)));
    const tenantId = request.authUser?.isSuperAdmin ? "*" : resolveTenantId(request);
    const jobs = await queueService.listJobs(name, tenantId, limit);
    return reply.send({ success: true, queue: name, data: jobs });
  });

  // 3. Encolar un trabajo manualmente o desde automatizaciones
  fastify.post("/queues/:name/enqueue", async (request, reply) => {
    const { name } = request.params as { name: string };
    if (!isValidQueueName(name)) {
      return reply.status(400).send({
        success: false,
        message: `Cola inválida. Disponibles: ${QUEUE_NAMES.join(", ")}`,
      });
    }
    const parsed = enqueueSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        message: "Payload de trabajo inválido.",
        errors: parsed.error.flatten(),
      });
    }
    const tenantId = resolveTenantId(request);
    const job = await queueService.enqueue(name, {
      tenantId,
      jobName: parsed.data.jobName,
      data: parsed.data.data,
      delayMs: parsed.data.delayMs,
      attempts: parsed.data.attempts,
    });
    return reply.status(202).send({ success: true, data: job });
  });

  // 4. Pausar / Reanudar una cola
  fastify.post("/queues/:name/pause", async (request, reply) => {
    const { name } = request.params as { name: string };
    if (!isValidQueueName(name)) {
      return reply.status(400).send({ success: false, message: "Cola inválida." });
    }
    await queueService.pauseQueue(name);
    return reply.send({ success: true, message: `Cola '${name}' pausada.` });
  });

  fastify.post("/queues/:name/resume", async (request, reply) => {
    const { name } = request.params as { name: string };
    if (!isValidQueueName(name)) {
      return reply.status(400).send({ success: false, message: "Cola inválida." });
    }
    await queueService.resumeQueue(name);
    return reply.send({ success: true, message: `Cola '${name}' reanudada.` });
  });

  // 5. Reintentar un trabajo fallido
  fastify.post("/queues/:name/retry/:jobId", async (request, reply) => {
    const { name, jobId } = request.params as { name: string; jobId: string };
    if (!isValidQueueName(name)) {
      return reply.status(400).send({ success: false, message: "Cola inválida." });
    }
    const ok = await queueService.retryJob(name, jobId);
    if (!ok) {
      return reply.status(404).send({ success: false, message: "Trabajo no encontrado para reintentar." });
    }
    return reply.send({ success: true, message: `Trabajo '${jobId}' reencolado.` });
  });
};
