import { ListDetailSkeleton } from "@/components/app/skeletons";

/** Esqueleto de carga · Buscar vecinos o servicios. */
export default function Loading() {
  return <ListDetailSkeleton avatar rows={5} />;
}
