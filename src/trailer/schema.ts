import {zColor} from '@remotion/zod-types';
import {z} from 'zod';

export const trailerSchema = z.object({
  primaryColor: zColor(),
  hook: z.object({
    requests: z.array(z.string()).min(1).max(5),
    line: z.string(),
  }),
  brand: z.object({claim: z.string()}),
  tables: z.object({title: z.string(), text: z.string(), toast: z.string()}),
  rewards: z.object({
    title: z.string(),
    text: z.string(),
    cardTitle: z.string(),
    done: z.string(),
  }),
  menu: z.object({
    title: z.string(),
    text: z.string(),
    languages: z
      .array(z.object({code: z.string(), heading: z.string(), dishes: z.array(z.string())}))
      .min(1),
  }),
  outro: z.object({title: z.string(), button: z.string(), url: z.string()}),
});

export type TrailerProps = z.infer<typeof trailerSchema>;
