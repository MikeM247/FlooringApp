import { z } from 'zod';

export const roleSchema = z.enum(['customer', 'admin']);

export const pointSchema = z.object({
  x: z.number(),
  y: z.number(),
});

export const createProjectSchema = z.object({
  name: z.string().min(1).max(120),
});

export const createRoomSchema = z.object({
  projectId: z.string().cuid(),
  name: z.string().min(1).max(120),
});

export const uploadCaptureSchema = z.object({
  roomId: z.string().cuid(),
  photoDataUrl: z.string().startsWith('data:image/'),
});

export const calibrationPresetSchema = z.enum(['A4', 'CREDIT_CARD', 'MANUAL']);

export const savePlanSchema = z.object({
  roomId: z.string().cuid(),
  captureId: z.string().cuid(),
  polygon: z.array(pointSchema).min(3),
  calibration: z.object({
    preset: calibrationPresetSchema,
    pixels: z.number().positive(),
    meters: z.number().positive(),
  }),
  wastePercent: z.number().min(0).max(50).default(10),
});

export const computeMeasurementSchema = z.object({
  polygon: z.array(pointSchema).min(3),
  calibration: z.object({
    pixels: z.number().positive(),
    meters: z.number().positive(),
  }),
  wastePercent: z.number().min(0).max(50),
});

export const createVisualizationSchema = z.object({
  roomId: z.string().cuid(),
  captureId: z.string().cuid(),
  materialId: z.string().cuid(),
  maskPolygon: z.array(pointSchema).min(3),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
