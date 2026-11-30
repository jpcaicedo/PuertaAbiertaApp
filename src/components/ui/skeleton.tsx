import { cn } from "@/lib/utils";

/**
 * Skeleton: bloque provisional que muestra la forma del contenido mientras cargan los datos reales.
 * Usa la utilidad `skeleton` (gris con brillo, en claro y oscuro). Es decorativo: los lectores
 * de pantalla escuchan "Cargando…" una sola vez desde `SkeletonScreen`.
 */
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("skeleton shrink-0 rounded-[10px]", className)} {...props} />;
}

/** Varias líneas de texto; la última más corta, como un párrafo real. */
export function SkeletonText({ lines = 2, className }: { lines?: number; className?: string }) {
  return (
    <div aria-hidden className={cn("flex w-full flex-col gap-2", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={cn("h-3.5", i === lines - 1 && lines > 1 ? "w-3/5" : "w-full")} />
      ))}
    </div>
  );
}
