import { ReactNode } from "react";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  className?: string;
  onClick?: () => void;
};

// Премиальная кнопка со всеми базовыми состояниями: hover, active, focus, disabled, loading.
export function Button({
  children,
  variant = "primary",
  loading = false,
  className,
  onClick,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-cyan-400 text-slate-950 shadow-glow hover:bg-cyan-300 active:bg-cyan-500",
    secondary:
      "border border-white/10 bg-white/[0.06] text-white hover:bg-white/[0.10] active:bg-white/[0.14]",
    ghost:
      "text-zinc-300 hover:bg-white/[0.08] hover:text-white active:bg-white/[0.12]",
    danger:
      "bg-rose-500 text-white hover:bg-rose-400 active:bg-rose-600",
  };

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={clsx(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition duration-200 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
        "disabled:cursor-not-allowed disabled:opacity-60",
        "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        variants[variant],
        className,
      )}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

type CardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
};

// Универсальная premium-карточка с мягким свечением и hover-состоянием.
export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] shadow-premium backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/[0.10] before:to-transparent before:opacity-60",
        interactive &&
          "transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.07]",
        className,
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200",
        className,
      )}
    >
      {children}
    </span>
  );
}

// Skeleton-компонент для загрузочных состояний, имитирует реальный layout.
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        "animate-shimmer rounded-2xl bg-[linear-gradient(110deg,rgba(255,255,255,0.04),rgba(255,255,255,0.12),rgba(255,255,255,0.04))] bg-[length:700px_100%]",
        className,
      )}
    />
  );
}

export function ProgressBar({
  value,
  label,
  status = "active",
}: {
  value: number;
  label: string;
  status?: "active" | "success" | "error";
}) {
  const safeValue = Math.max(0, Math.min(value, 100));

  const color = {
    active: "from-cyan-300 via-blue-400 to-violet-400",
    success: "from-emerald-300 via-emerald-400 to-cyan-300",
    error: "from-rose-300 via-rose-500 to-orange-400",
  }[status];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-300">{label}</span>
        <span className="tabular-nums text-zinc-400">{safeValue}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className={clsx("h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out", color)}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}

export function EmptyState() {
  return (
    <Card className="p-6 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
        <span className="text-2xl">✨</span>
      </div>
      <h3 className="text-lg font-semibold text-white">История пока пустая</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-400">
        Вставь первую ссылку — здесь появятся статусы загрузок, качество, платформа и быстрые действия.
      </p>
      <Button className="mt-5">Добавить первую ссылку</Button>
    </Card>
  );
}

export function ErrorState() {
  return (
    <Card className="border-rose-300/20 bg-rose-500/[0.055] p-6">
      <div className="mb-3 inline-flex rounded-full bg-rose-400/10 px-3 py-1 text-xs font-semibold text-rose-200">
        Ошибка обработки
      </div>
      <h3 className="text-lg font-semibold text-white">Не удалось получить metadata</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-400">
        Платформа временно ограничила доступ. Можно повторить запрос или открыть защищенную web-ссылку.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant="danger">Повторить</Button>
        <Button variant="secondary">Открыть web fallback</Button>
      </div>
    </Card>
  );
}
