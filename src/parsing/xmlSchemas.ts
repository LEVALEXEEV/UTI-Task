import { z } from "zod";

const requiredText = z.string().trim().min(1, "Обязательное поле");


const numberFromText = requiredText
  .transform(value => Number(value))
  .pipe(z.number());

const booleanFromText = z
  .enum(["true", "false"])
  .transform(value => value === "true");


const sectionIdsFromText = z
  .string()
  .trim()
  .transform(value =>
    value === ""
      ? []
      : value.split(",").map(id => id.trim()),
  )
  .pipe(z.array(requiredText));

export const xmlNodeSchema = z.object({
  Id: requiredText,
  Guid: requiredText,
  X: numberFromText,
  Y: numberFromText,
  Z: numberFromText,
});

export const xmlSectionSchema = z.object({
  Id: requiredText,
  Guid: requiredText,
  StartNodeId: requiredText,
  EndNodeId: requiredText,
  Thickness: numberFromText,
});

export const xmlExcavationSchema = z.object({
  Id: requiredText,
  Guid: requiredText,
  Sections: sectionIdsFromText,
  Name: requiredText,
  ObjectId: requiredText,
  ExcavationType: requiredText,
});

export const xmlHorizonSchema = z.object({
  Id: requiredText,
  Guid: requiredText,
  Sections: sectionIdsFromText,
  Name: requiredText,
  ObjectId: requiredText,
  Active: booleanFromText.optional(),
  Visible: booleanFromText.optional(),
  Altitude: numberFromText,
  IsMine: booleanFromText,
});

export const xmlSchemeSchema = z.object({
  Graph: z.object({
    Nodes: z.object({
      Node: z.array(xmlNodeSchema),
    }),
    Sections: z.object({
      Section: z.array(xmlSectionSchema),
    }),
    Excavations: z.object({
      Excavation: z.array(xmlExcavationSchema),
    }),
    Horizons: z.object({
      Horizon: z.array(xmlHorizonSchema),
    }),
  }),
});


export type XmlNode = z.infer<typeof xmlNodeSchema>;
export type XmlSection = z.infer<typeof xmlSectionSchema>;
export type XmlExcavation = z.infer<typeof xmlExcavationSchema>;
export type XmlHorizon = z.infer<typeof xmlHorizonSchema>;
export type XmlScheme = z.infer<typeof xmlSchemeSchema>;