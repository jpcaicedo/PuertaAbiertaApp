import { FormSkeleton } from "@/components/app/skeletons";

/** Esqueleto de carga · Ofrecer un servicio. */
export default function Loading() {
  return <FormSkeleton fields={5} />;
}
