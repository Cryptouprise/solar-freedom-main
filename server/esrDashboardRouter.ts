import { z } from "zod";
import { adminProcedure, router } from "./_core/trpc";
import {
  addEsrContact,
  appendEsrActivity,
  getEsrDashboardState,
  logEsrThreadMessage,
  moveEsrContact,
  updateEsrContact,
  updateEsrFollowUp,
  updateEsrLearning,
  addEsrLead,
  updateEsrAsset,
  updateEsrLead,
} from "./esrDashboard";
import { ESR_ACQUISITION_SOURCE_KEYS, ESR_LEAD_STAGE_KEYS, ESR_PRODUCT_FIT_KEYS, ESR_PRODUCT_LINE_KEYS, ESR_CATEGORY_KEYS, ESR_COLUMN_KEYS, ESR_OUTCOME_KEYS, ESR_STATUS_KEYS, ESR_TYPE_KEYS } from "../shared/esrDashboard";

const text = (max: number) => z.string().trim().max(max);
const contactPatch = z.object({
  name: text(200).min(1).optional(),
  firm: text(300).optional(),
  type: z.enum(ESR_TYPE_KEYS).optional(),
  category: z.enum(ESR_CATEGORY_KEYS).optional(),
  column: z.enum(ESR_COLUMN_KEYS).optional(),
  hq: text(500).optional(),
  statesCovered: text(1000).optional(),
  publishedFees: text(500).optional(),
  feeAmount: z.number().nonnegative().max(1_000_000).nullable().optional(),
  capacitySignals: text(2000).optional(),
  email: z.union([z.literal(""), z.string().trim().email().max(254)]).optional(),
  phone: text(60).optional(),
  contactUrl: z.union([z.literal(""), z.string().trim().url().max(500)]).optional(),
  website: z.union([z.literal(""), z.string().trim().url().max(500)]).optional(),
  source: text(500).optional(),
  status: z.enum(ESR_STATUS_KEYS).optional(),
  intel: text(4000).optional(),
  risks: text(4000).optional(),
});

/**
 * ESR AI Agent Dashboard API (admin only). Read/write internal intel only:
 * there is no send-email procedure and nothing here calls GoHighLevel.
 */
export const esrDashboardRouter = router({
  state: adminProcedure.query(() => getEsrDashboardState()),

  moveContact: adminProcedure
    .input(z.object({ id: z.string().min(1).max(80), column: z.enum(ESR_COLUMN_KEYS) }))
    .mutation(({ input }) => moveEsrContact(input.id, input.column)),

  updateContact: adminProcedure
    .input(z.object({ id: z.string().min(1).max(80), patch: contactPatch }))
    .mutation(({ input }) => updateEsrContact(input.id, input.patch)),

  updateFollowUp: adminProcedure
    .input(z.object({
      id: z.string().min(1).max(80),
      followUp: z.object({
        lastTouch: z.string().max(40).nullable().optional(),
        nextAction: text(500).optional(),
        outcome: z.enum(ESR_OUTCOME_KEYS).optional(),
        notes: text(5000).optional(),
      }),
    }))
    .mutation(({ input }) => updateEsrFollowUp(input.id, input.followUp)),

  updateLearning: adminProcedure
    .input(z.object({
      id: z.string().min(1).max(80),
      learning: z.object({
        compliance: text(4000).optional(),
        feeNegotiation: text(4000).optional(),
        notes: text(4000).optional(),
        productFit: z.partialRecord(z.enum(ESR_PRODUCT_LINE_KEYS), z.enum(ESR_PRODUCT_FIT_KEYS)).optional(),
      }),
    }))
    .mutation(({ input }) => updateEsrLearning(input.id, input.learning as Parameters<typeof updateEsrLearning>[1])),

  addContact: adminProcedure
    .input(contactPatch.extend({ name: text(200).min(1), column: z.enum(ESR_COLUMN_KEYS), nextAction: text(500).optional() }))
    .mutation(({ input }) => {
      const { nextAction, ...rest } = input;
      return addEsrContact({ ...rest, followUp: { lastTouch: null, nextAction: nextAction ?? "", outcome: "pending", notes: "" } });
    }),

  logThreadMessage: adminProcedure
    .input(z.object({
      threadId: z.string().min(1).max(80),
      direction: z.enum(["inbound", "note"]),
      from: text(254).optional(),
      body: text(8000).min(1),
      at: z.string().max(40).optional(),
    }))
    .mutation(({ input }) => logEsrThreadMessage(input.threadId, input)),

  addLead: adminProcedure
    .input(z.object({
      reference: text(120).min(1),
      acquisitionSource: z.enum(ESR_ACQUISITION_SOURCE_KEYS),
      stage: z.enum(ESR_LEAD_STAGE_KEYS).optional(),
      appointmentAt: z.string().max(40).nullable().optional(),
      revenue: z.number().nonnegative().max(10_000_000).optional(),
      notes: text(2000).optional(),
    }))
    .mutation(({ input }) => addEsrLead(input)),

  updateLead: adminProcedure
    .input(z.object({
      id: z.string().min(1).max(80),
      patch: z.object({
        stage: z.enum(ESR_LEAD_STAGE_KEYS).optional(),
        acquisitionSource: z.enum(ESR_ACQUISITION_SOURCE_KEYS).optional(),
        appointmentAt: z.string().max(40).nullable().optional(),
        revenue: z.number().nonnegative().max(10_000_000).optional(),
        notes: text(2000).optional(),
      }),
    }))
    .mutation(({ input }) => updateEsrLead(input.id, input.patch)),

  updateAsset: adminProcedure
    .input(z.object({
      id: z.string().min(1).max(80),
      patch: z.object({
        summary: text(2000).optional(),
        capacity: text(1000).optional(),
        role: text(2000).optional(),
        provenResults: text(2000).optional(),
        notes: text(4000).optional(),
        pricingModels: z.array(z.object({ label: text(120).min(1), detail: text(1000) })).max(10).optional(),
      }),
    }))
    .mutation(({ input }) => updateEsrAsset(input.id, input.patch)),

  postActivity: adminProcedure
    .input(z.object({
      message: text(600).min(3),
      actor: z.enum(["agent", "operator"]).default("agent"),
      kind: z.enum(["intel", "note", "status"]).default("intel"),
      contactId: z.string().max(80).optional(),
    }))
    .mutation(({ input }) => appendEsrActivity(input)),
});
