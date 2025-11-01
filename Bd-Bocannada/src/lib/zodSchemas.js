import { z } from "zod";


export const strainSchema = z.object({
name: z.string().min(2),
breeder: z.string().optional(),
genetics: z.string().optional(),
type: z.enum(["indica","sativa","hybrid"]).default("hybrid"),
indicaPct: z.number().min(0).max(100).optional(),
sativaPct: z.number().min(0).max(100).optional(),
thcPct: z.number().min(0).max(50).optional(),
cbdPct: z.number().min(0).max(30).optional(),
flowerDays: z.number().min(1).max(120).optional(),
yieldIndoor_g_m2: z.number().optional(),
yieldOutdoor_g_m2: z.number().optional(),
flavors: z.array(z.string()).optional(),
effects: z.array(z.string()).optional(),
slug: z.string().optional(),
});


export const plantSchema = z.object({
name: z.string().min(2),
strainId: z.string(),
origin: z.enum(["seed","clone"]).default("seed"),
stage: z.enum(["seedling","veg","flower","harvest","cured"]).default("veg"),
medium: z.string().optional(),
potSizeL: z.number().optional(),
vegStart: z.string().optional(),
notes: z.string().optional(),
});


export const eventSchema = z.object({
plantId: z.string(),
type: z.enum(["watering","feed","prune","transplant","flush","measure"]).default("watering"),
date: z.string(),
volumeMl: z.number().optional(),
ec: z.number().optional(),
ph: z.number().optional(),
notes: z.string().optional(),
});