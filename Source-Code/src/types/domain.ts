import { z } from 'zod';

import type { EntityId, ISODateString } from './common';

export const hexColorSchema = z.string().regex(/^#[0-9A-Fa-f]{6}$/);

export const categorySchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(60),
  color: hexColorSchema,
  icon: z.string().min(1).max(40),
  isDefault: z.boolean(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});
export type Category = z.infer<typeof categorySchema>;

export const categoryInputSchema = z.object({
  name: z.string().trim().min(1).max(60),
  color: hexColorSchema,
  icon: z.string().trim().min(1).max(40),
});
export type CategoryInput = z.infer<typeof categoryInputSchema>;

export const recordInputSchema = z.object({
  title: z.string().trim().min(1).max(120),
  expression: z.string().trim().min(1).max(500),
  resultValue: z.string().trim().min(1).max(120),
  categoryId: z.string().min(1).nullable(),
  notes: z.string().max(2000).default(''),
  isPinned: z.boolean().default(false),
});
export type RecordInput = z.infer<typeof recordInputSchema>;

export interface SafeCalRecord extends RecordInput {
  id: EntityId;
  createdAt: ISODateString;
  updatedAt: ISODateString;
  deletedAt: ISODateString | null;
}

export interface PresetRecord {
  id: EntityId;
  name: string;
  expressionTemplate: string;
  categoryId: EntityId | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface AuditLogEntry {
  id: EntityId;
  action: string;
  entityType: string;
  entityId: EntityId | null;
  summary: string;
  createdAt: ISODateString;
}

export interface WorkspaceSummary {
  activeRecordCount: number;
  categoryCount: number;
  schemaVersion: number;
}
