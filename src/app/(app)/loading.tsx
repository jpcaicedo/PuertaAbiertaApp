import { HomeSkeleton } from "@/components/app/skeletons";

/** Esqueleto de carga · Al cambiar de pestaña (cualquier pantalla con barra inferior sin esqueleto propio). */
export default function Loading() {
  return <HomeSkeleton />;
}
