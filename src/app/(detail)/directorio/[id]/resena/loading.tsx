import { FormSkeleton } from "@/components/app/skeletons";

/** Esqueleto de carga · Dejar una reseña. */
export default function Loading() {
  return <FormSkeleton fields={2} />;
}
