import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/*
 * Pantallas de carga (skeleton screens). Cada una imita la estructura de la pantalla real
 * (mismos márgenes, alturas y radios) para que al llegar los datos nada salte de lugar.
 * Se usan desde los `loading.tsx` de cada ruta: aparecen al instante al tocar un enlace.
 */

/* ───────────────────────── Piezas comunes ───────────────────────── */

/** Contenedor: anuncia "Cargando…" una sola vez a los lectores de pantalla. */
function SkeletonScreen({ tabs = false, className, children }: { tabs?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <main
      aria-busy="true"
      className={cn("relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-bg", tabs && "pb-tabbar", className)}
    >
      <span className="sr-only" role="status">
        Cargando…
      </span>
      {children}
    </main>
  );
}

/** Encabezado de las pestañas: avatar, nombre y unidad; a la derecha Mensajes, campana y logo. */
function TabHeader() {
  return (
    <div className="pt-[max(40px,env(safe-area-inset-top))]">
      <div className="flex h-16 items-center justify-between px-5">
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-3 w-28" />
          </div>
        </div>
        <div className="flex items-center gap-3.5">
          <Skeleton className="size-[22px] rounded-full" />
          <Skeleton className="size-[22px] rounded-full" />
          <Skeleton className="h-7 w-[42px] rounded-[8px]" />
        </div>
      </div>
    </div>
  );
}

/** Encabezado de los detalles: solo la flecha de atrás. */
function DetailHeader() {
  return (
    <div className="h-[92px] shrink-0 pt-[max(48px,env(safe-area-inset-top))] pl-3">
      <div className="grid size-11 place-items-center">
        <Skeleton className="size-7 rounded-full" />
      </div>
    </div>
  );
}

/** Título grande de la pantalla con un botón a la derecha (Ofrecer servicio, Vender…). */
function TitleRow({ action = true, title = "w-36" }: { action?: boolean; title?: string }) {
  return (
    <div className="flex w-full items-center justify-between">
      <Skeleton className={cn("h-8", title)} />
      {action && <Skeleton className="h-9 w-[132px] rounded-[20px]" />}
    </div>
  );
}

function SearchBox() {
  return <Skeleton className="h-[46px] w-full rounded-chip" />;
}

function Chips({ widths = ["w-16", "w-20", "w-16", "w-[72px]"] }: { widths?: string[] }) {
  return (
    <div className="flex w-full gap-2 overflow-hidden">
      {widths.map((w, i) => (
        <Skeleton key={i} className={cn("h-9 rounded-[20px]", w)} />
      ))}
    </div>
  );
}

/** Tarjeta blanca (o del color de superficie) que contiene esqueletos. */
function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("flex w-full flex-col gap-2.5 rounded-[20px] bg-surface p-4", className)}>{children}</div>;
}

/** Tarjeta de plan: foto arriba, insignia, título, lugar, cupos y botón "Ver más". */
function PlanCard() {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-[20px] bg-surface">
      <Skeleton className="h-[156px] w-full rounded-none" />
      <div className="flex flex-col gap-2.5 p-4">
        <Skeleton className="h-6 w-32 rounded-[14px]" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3.5 w-1/2" />
        <Skeleton className="h-3.5 w-2/5" />
        <Skeleton className="mt-1 h-[52px] w-full rounded-[80px]" />
      </div>
    </div>
  );
}

/** Fila de lista: icono o avatar, dos líneas de texto. */
function ListRow({ avatar = false, trailing = false }: { avatar?: boolean; trailing?: boolean }) {
  return (
    <div className="flex items-center gap-3.5 px-4 py-3.5">
      <Skeleton className={avatar ? "size-12 rounded-full" : "size-[38px] rounded-field"} />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Skeleton className="h-3.5 w-3/5" />
        <Skeleton className="h-3 w-4/5" />
      </div>
      {trailing && <Skeleton className="h-3 w-9" />}
    </div>
  );
}

function ListGroup({ rows = 3, avatar = false, trailing = false }: { rows?: number; avatar?: boolean; trailing?: boolean }) {
  return (
    <div className="w-full divide-y divide-border/60 overflow-hidden rounded-[18px] bg-surface">
      {Array.from({ length: rows }, (_, i) => (
        <ListRow key={i} avatar={avatar} trailing={trailing} />
      ))}
    </div>
  );
}

/** Barra inferior de acciones de un detalle (botón principal). */
function ActionBar() {
  return (
    <div className="sticky bottom-0 mt-auto w-full bg-bg px-5 pt-3 pb-[max(20px,env(safe-area-inset-bottom))]">
      <Skeleton className="h-[52px] w-full rounded-[80px]" />
    </div>
  );
}

/* ───────────────────────── Pestañas ───────────────────────── */

/** Inicio: aviso, reporte de daños, fila del Marketplace y próxima actividad. */
export function HomeSkeleton() {
  return (
    <SkeletonScreen tabs>
      <TabHeader />
      <div className="flex flex-col gap-3 px-5 pt-3">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-44" />
        <Card className="mt-2 flex-row items-center gap-3 p-3">
          <Skeleton className="size-11 rounded-chip" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-3.5 w-2/5" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </Card>
        <Card className="flex-row items-center gap-3 p-3">
          <Skeleton className="size-11 rounded-chip" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-3.5 w-1/3" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        </Card>

        <div className="mt-4 flex items-center justify-between">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="-mr-5 flex gap-3 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex w-[136px] shrink-0 flex-col gap-1.5">
              <Skeleton className="aspect-square w-full rounded-card" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-3 w-24" />
            </div>
          ))}
        </div>

        <Skeleton className="mt-4 h-5 w-40" />
        <PlanCard />
      </div>
    </SkeletonScreen>
  );
}

/** Agenda: título, dos botones, mes, semana de 7 días, categorías y tarjetas de planes. */
export function AgendaSkeleton() {
  return (
    <SkeletonScreen tabs>
      <TabHeader />
      <div className="flex flex-col gap-4 px-5 pt-3">
        <Skeleton className="h-8 w-28" />
        <div className="-mt-1 grid grid-cols-2 gap-2.5">
          <Skeleton className="h-10 rounded-[20px]" />
          <Skeleton className="h-10 rounded-[20px]" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-14" />
        </div>
        <div className="-mt-2 flex justify-between">
          {Array.from({ length: 7 }, (_, i) => (
            <Skeleton key={i} className="h-[66px] w-[46px] rounded-chip" />
          ))}
        </div>
        <Chips widths={["w-16", "w-[88px]", "w-20", "w-[72px]", "w-9"]} />
        <PlanCard />
        <PlanCard />
      </div>
    </SkeletonScreen>
  );
}

/** Directorio: título, buscador, filtros y tarjetas de vecinos que ofrecen servicios. */
export function DirectorySkeleton() {
  return (
    <SkeletonScreen tabs>
      <TabHeader />
      <div className="flex flex-col gap-3.5 px-5 pt-3">
        <TitleRow />
        <Skeleton className="-mt-1 h-3.5 w-60" />
        <SearchBox />
        <Chips />
        {[0, 1, 2].map((i) => (
          <Card key={i}>
            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-full" />
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-3.5 w-48" />
            <SkeletonText lines={2} />
            <div className="flex gap-2 pt-0.5">
              <Skeleton className="h-[46px] flex-1 rounded-[80px]" />
              <Skeleton className="size-[46px] rounded-full" />
            </div>
          </Card>
        ))}
      </div>
    </SkeletonScreen>
  );
}

/** Marketplace: título, buscador, categorías y cuadrícula de productos. */
export function MarketplaceSkeleton() {
  return (
    <SkeletonScreen tabs>
      <TabHeader />
      <div className="flex flex-col gap-3.5 px-5 pt-3">
        <TitleRow action title="w-40" />
        <Skeleton className="-mt-1 h-3.5 w-56" />
        <SearchBox />
        <Chips widths={["w-16", "w-20", "w-[76px]", "w-[68px]"]} />
        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Skeleton className="aspect-square w-full rounded-card" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonScreen>
  );
}

/** Mapa: buscador, filtros y el área del mapa. */
export function MapSkeleton() {
  return (
    <SkeletonScreen tabs className="h-dvh overflow-hidden pb-0">
      <TabHeader />
      <div className="flex shrink-0 gap-2 px-5 pt-1">
        <Skeleton className="h-[46px] flex-1 rounded-chip" />
        <Skeleton className="size-[46px] rounded-chip" />
      </div>
      <div className="px-5 pt-2 pb-2.5">
        <Chips widths={["w-16", "w-24", "w-20", "w-[88px]"]} />
      </div>
      <Skeleton className="w-full flex-1 rounded-none" />
    </SkeletonScreen>
  );
}

/** Perfil: título, foto, nombre y las listas de opciones. */
export function ProfileSkeleton() {
  return (
    <SkeletonScreen tabs>
      <div className="flex flex-col items-start gap-4 px-5 pt-[max(56px,env(safe-area-inset-top))]">
        <Skeleton className="h-7 w-24" />
        <div className="flex items-center gap-4">
          <Skeleton className="size-16 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-3.5 w-28" />
          </div>
        </div>
        <Skeleton className="mt-2 h-3.5 w-24" />
        <ListGroup rows={4} />
        <Skeleton className="mt-2 h-3.5 w-28" />
        <ListGroup rows={3} />
      </div>
    </SkeletonScreen>
  );
}

/** Avisos y listas con encabezado de pestaña (Administración, Zonas comunes). */
export function TabListSkeleton({ cards = false }: { cards?: boolean }) {
  return (
    <SkeletonScreen tabs>
      <DetailHeader />
      <div className="flex flex-col gap-3 px-5 pt-3">
        <Skeleton className="h-8 w-44" />
        <Skeleton className="h-4 w-64" />
        {cards ? (
          [0, 1, 2].map((i) => (
            <Card key={i} className="flex-row items-center gap-3 p-3">
              <Skeleton className="size-[88px] rounded-card" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </Card>
          ))
        ) : (
          <ListGroup rows={5} trailing />
        )}
      </div>
    </SkeletonScreen>
  );
}

/* ───────────────────────── Detalles ───────────────────────── */

/** Detalle de un plan: foto grande, insignias, título, datos y botón. */
export function ActivityDetailSkeleton() {
  return (
    <SkeletonScreen>
      <Skeleton className="h-[280px] w-full rounded-none" />
      <div className="-mt-6 flex flex-1 flex-col gap-3 rounded-t-[28px] bg-bg px-5 pt-6">
        <div className="flex gap-2">
          <Skeleton className="h-7 w-32 rounded-[14px]" />
          <Skeleton className="h-7 w-24 rounded-[14px]" />
        </div>
        <Skeleton className="h-7 w-4/5" />
        <SkeletonText lines={3} className="pt-1" />
        <div className="mt-2 flex flex-col gap-3 rounded-[18px] bg-surface p-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-field" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-3.5 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <ActionBar />
    </SkeletonScreen>
  );
}

/** Detalle de un servicio: foto del vecino, nombre, título, calificación y reseñas. */
export function ServiceDetailSkeleton() {
  return (
    <SkeletonScreen>
      <DetailHeader />
      <div className="flex flex-col items-center gap-2.5 px-5 pt-1">
        <Skeleton className="size-[104px] rounded-full" />
        <Skeleton className="mt-1 h-5 w-40" />
        <Skeleton className="h-3.5 w-28" />
      </div>
      <div className="flex flex-col gap-3 px-5 pt-6">
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-3.5 w-52" />
        <SkeletonText lines={3} />
        <Skeleton className="mt-3 h-5 w-40" />
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-2.5 rounded-card bg-surface p-3">
            <Skeleton className="size-8 rounded-full" />
            <div className="flex flex-1 flex-col gap-1.5">
              <Skeleton className="h-3.5 w-28" />
              <SkeletonText lines={2} />
            </div>
          </div>
        ))}
      </div>
      <ActionBar />
    </SkeletonScreen>
  );
}

/** Detalle de un producto: foto, precio, título, descripción y vendedor. */
export function ProductDetailSkeleton() {
  return (
    <SkeletonScreen>
      <DetailHeader />
      <div className="flex flex-col gap-3 px-5">
        <Skeleton className="aspect-[4/3] w-full rounded-[20px]" />
        <Skeleton className="mt-1 h-7 w-32" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-6 w-24 rounded-[14px]" />
        <SkeletonText lines={3} className="pt-1" />
        <Card className="mt-2 flex-row items-center gap-3">
          <Skeleton className="size-12 rounded-full" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </Card>
      </div>
      <ActionBar />
    </SkeletonScreen>
  );
}

/** Bandeja de Mensajes, Notificaciones, PQRS y listas de la administración. */
export function ListDetailSkeleton({ avatar = false, rows = 6 }: { avatar?: boolean; rows?: number }) {
  return (
    <SkeletonScreen>
      <DetailHeader />
      <div className="flex flex-col gap-4 px-5 pt-3">
        <Skeleton className="h-8 w-44" />
        <Skeleton className="-mt-1 h-4 w-64" />
        <ListGroup rows={rows} avatar={avatar} trailing={avatar} />
      </div>
    </SkeletonScreen>
  );
}

/** Conversación: encabezado con la persona, burbujas a ambos lados y la caja para escribir. */
export function ChatSkeleton() {
  const bubbles: { mine: boolean; w: string; h: string }[] = [
    { mine: false, w: "w-[62%]", h: "h-12" },
    { mine: true, w: "w-[48%]", h: "h-10" },
    { mine: false, w: "w-[70%]", h: "h-16" },
    { mine: true, w: "w-[56%]", h: "h-10" },
    { mine: true, w: "w-[38%]", h: "h-10" },
  ];
  return (
    <SkeletonScreen className="h-dvh">
      <div className="flex shrink-0 items-center gap-3 border-b border-border/60 px-3 pt-[max(48px,env(safe-area-inset-top))] pb-3">
        <Skeleton className="size-7 rounded-full" />
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2.5 px-4 py-4">
        {bubbles.map((b, i) => (
          <Skeleton key={i} className={cn("rounded-[18px]", b.w, b.h, b.mine ? "self-end" : "self-start")} />
        ))}
      </div>
      <div className="flex shrink-0 items-center gap-2 px-3 pt-2 pb-[max(16px,env(safe-area-inset-bottom))]">
        <Skeleton className="size-11 rounded-full" />
        <Skeleton className="h-11 flex-1 rounded-[22px]" />
        <Skeleton className="size-11 rounded-full" />
      </div>
    </SkeletonScreen>
  );
}

/** Formularios (crear plan, vender, ofrecer servicio, nuevo reporte, reservar). */
export function FormSkeleton({ fields = 4 }: { fields?: number }) {
  return (
    <SkeletonScreen>
      <DetailHeader />
      <div className="flex flex-col gap-4 px-5 pt-3">
        <Skeleton className="h-8 w-52" />
        <Skeleton className="-mt-1 h-4 w-64" />
        {Array.from({ length: fields }, (_, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-[52px] w-full rounded-field" />
          </div>
        ))}
      </div>
      <ActionBar />
    </SkeletonScreen>
  );
}

/** Detalle genérico (pantallas de confirmación, zonas, avisos): foto, título y texto. */
export function DetailSkeleton() {
  return (
    <SkeletonScreen>
      <DetailHeader />
      <div className="flex flex-col gap-3 px-5 pt-3">
        <Skeleton className="h-[180px] w-full rounded-[20px]" />
        <Skeleton className="mt-1 h-7 w-3/4" />
        <SkeletonText lines={3} />
        <Card className="mt-2">
          <SkeletonText lines={3} />
        </Card>
      </div>
      <ActionBar />
    </SkeletonScreen>
  );
}
