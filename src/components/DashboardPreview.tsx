import { motion } from "framer-motion";
import { Bell, ChevronRight, CreditCard, Menu, Search, Settings, UserCircle } from "lucide-react";
import { activity, navItems, stats } from "../data/mock";
import { Button, Card, EmptyState, ErrorState, ProgressBar, Skeleton } from "./ui";

export function DashboardPreview() {
  return (
    <section id="dashboard" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">Dashboard preview</p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
              Не просто экран — полноценный интерфейс продукта.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-zinc-400">
            AppShell, sidebar, метрики, активности, usage meter, загрузочные и ошибочные состояния уже продуманы.
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="grid min-h-[680px] lg:grid-cols-[280px_1fr]">
            <aside className="hidden border-r border-white/10 bg-white/[0.025] p-5 lg:block">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300 text-slate-950">
                  <span className="font-black">T</span>
                </div>
                <div>
                  <p className="font-bold text-white">TelOnyx</p>
                  <p className="text-xs text-zinc-500">Downloader Cloud</p>
                </div>
              </div>

              <nav className="space-y-2">
                {navItems.map((item, index) => (
                  <button
                    key={item.label}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
                      index === 0
                        ? "bg-cyan-300/10 text-cyan-100"
                        : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Current plan</p>
                <div className="mt-3 flex items-center justify-between">
                  <p className="font-semibold text-white">Plus</p>
                  <CreditCard className="h-4 w-4 text-cyan-200" />
                </div>
                <div className="mt-4">
                  <ProgressBar label="Daily downloads" value={62} />
                </div>
              </div>
            </aside>

            <main className="p-4 sm:p-6 lg:p-8">
              <header className="mb-7 flex items-center justify-between gap-4">
                <button className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-white lg:hidden">
                  <Menu className="h-5 w-5" />
                </button>

                <div className="hidden flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-zinc-400 md:flex">
                  <Search className="h-4 w-4" />
                  <span className="text-sm">Найти загрузку, платформу или статус…</span>
                </div>

                <div className="ml-auto flex items-center gap-2">
                  <button className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-zinc-300 transition hover:text-white">
                    <Bell className="h-5 w-5" />
                  </button>
                  <button className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-zinc-300 transition hover:text-white">
                    <Settings className="h-5 w-5" />
                  </button>
                  <button className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-zinc-300 transition hover:text-white">
                    <UserCircle className="h-5 w-5" />
                  </button>
                </div>
              </header>

              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm text-zinc-500">Добро пожаловать обратно</p>
                  <h3 className="mt-1 text-3xl font-black tracking-[-0.04em] text-white">
                    Overview
                  </h3>
                </div>
                <Button>Новая загрузка</Button>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <Card interactive className="p-5">
                      <p className="text-sm text-zinc-500">{stat.label}</p>
                      <p className="mt-3 text-3xl font-black tracking-[-0.04em] text-white">{stat.value}</p>
                      <p className="mt-1 text-sm text-cyan-200">{stat.detail}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
                <Card className="p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-500">Processing pipeline</p>
                      <h4 className="mt-1 text-xl font-bold text-white">Current download</h4>
                    </div>
                    <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                      Active
                    </span>
                  </div>

                  <div className="space-y-4">
                    <ProgressBar label="Fetching metadata" value={100} status="success" />
                    <ProgressBar label="Converting video" value={76} />
                    <ProgressBar label="Uploading to Telegram" value={48} />
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                  </div>
                </Card>

                <Card className="p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <h4 className="text-xl font-bold text-white">Activity</h4>
                    <button className="text-sm font-semibold text-cyan-200 hover:text-cyan-100">
                      View all
                    </button>
                  </div>

                  <div className="space-y-3">
                    {activity.map((item) => (
                      <div
                        key={item.title}
                        className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition hover:border-cyan-300/20 hover:bg-white/[0.06]"
                      >
                        <div className="rounded-2xl bg-cyan-300/10 p-2 text-cyan-200">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-white">{item.title}</p>
                          <p className="mt-1 text-sm leading-5 text-zinc-500">{item.description}</p>
                          <p className="mt-2 text-xs text-zinc-600">{item.time}</p>
                        </div>
                        <ChevronRight className="mt-2 h-4 w-4 text-zinc-600 transition group-hover:text-cyan-200" />
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <EmptyState />
                <ErrorState />
              </div>
            </main>
          </div>
        </Card>
      </div>
    </section>
  );
}
