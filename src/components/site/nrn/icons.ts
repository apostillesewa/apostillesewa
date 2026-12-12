import { Baby, FileSignature, FolderOpen, Landmark, Receipt } from "lucide-react";
import type { NrnServiceSlug } from "@/lib/nrn-config";

export const SERVICE_ICONS: Record<NrnServiceSlug, typeof Landmark> = {
  "power-of-attorney": FileSignature,
  "property-land": Landmark,
  "civil-registration": Baby,
  "documents-records": FolderOpen,
  "tax-bank": Receipt,
};
