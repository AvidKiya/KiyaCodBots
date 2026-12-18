import { AppLogo } from "@openbot/brand";
import { ChevronDown, Rss } from "@openbot/ui/icons";
import { createMemo, createSignal, createUniqueId, For, Show } from "solid-js";
import {
  formatClock,
  formatDay,
  formatDayTime,
  formatDuration,
  formatLongDay,
  formatMinutes,
  formatMonth,
  formatTime,
  formatUptime,
  STAGE_LABELS,
  STATE_LABELS,
} from "./format";
import {
  currentState,
  type Incident,
  type IncidentUpdate,
  isActive,
  SERVICES,
  type ServiceId,
  type StatusDay,
  type StatusFile,
  type StatusState,
  serviceDays,
  serviceName,
  uptimePercent,
  worseState,
} from "./model";
import "./status.css";

export const ISSUES_URL = "https://github.com/openbot-hub/openbot/issues?q=label%3Astatus";
const SITE_URL = "https://openbot.run";
const LATE_CHECK_MS = 30 * 60_000;

type Range = 30 | 90;

export interface StatusPageProps {
  status: StatusFile;
  now: string;
}

function StateDot(props: { state: StatusState | null }) {
  return <span class="status-dot" data-state={props.state ?? "none"} aria-hidden="true" />;
}

function StateLabel(props: { state: StatusState | null }) {
  return (
    <span class="status-state" data-state={props.state ?? "none"}>
      {props.state ? STATE_LABELS[props.state] : "بدون داده"}
    </span>
  );
}

function RangeToggle(props: { range: Range; onChange: (range: Range) => void }) {
  return (
    <div class="status-toggle">
      <For each={[30, 90] as const}>
        {(range) => (
          <button
            type="button"
            aria-pressed={props.range === range ? "true" : "false"}
            onClick={() => props.onChange(range)}
          >
            {range} روز
          </button>
        )}
      </For>
    </div>
  );
}

function UpdateList(props: { updates: readonly IncidentUpdate[]; state: StatusState }) {
  return (
    <ol class="status-updates" data-state={props.state}>
      <For each={props.updates}>
        {(update) => (
          <li class="status-update">
            <p class="status-update-head">
              <span class="status-update-stage">{STAGE_LABELS[update.stage]}</span>
              <time class="status-muted" datetime={update.at}>
                {formatDayTime(update.at)}
              </time>
            </p>
            <p class="status-update-body">{update.body}</p>
          </li>
        )}
      </For>
    </ol>
  );
}

function ServiceTags(props: { ids: readonly ServiceId[] }) {
  return (
    <ul class="status-tags" aria-label="بخش‌های تحت تأثیر">
      <For each={props.ids}>{(id) => <li class="status-tag">{serviceName(id)}</li>}</For>
    </ul>
  );
}

function incidentWhen(incident: Incident, now: string) {
  if (incident.kind === "maintenance" && Date.parse(incident.startedAt) > Date.parse(now)) {
    return `زمان‌بندی‌شده برای ${formatDayTime(incident.startedAt)}${incident.resolvedAt ? ` تا ${formatTime(incident.resolvedAt)}` : ""}`;
  }
  if (incident.resolvedAt === null || Date.parse(incident.resolvedAt) > Date.parse(now)) {
    return `شروع: ${formatDayTime(incident.startedAt)} · ${formatDuration(incident.startedAt, now)} تاکنون`;
  }
  const sameDay = incident.startedAt.slice(0, 10) === incident.resolvedAt.slice(0, 10);
  const range = sameDay
    ? `${formatDay(incident.startedAt)}، ${formatClock(incident.startedAt)} تا ${formatTime(incident.resolvedAt)}`
    : `${formatDayTime(incident.startedAt)} تا ${formatDayTime(incident.resolvedAt)}`;
  return `${range} · ${formatDuration(incident.startedAt, incident.resolvedAt)}`;
}

function byMonth(incidents: readonly Incident[]) {
  const months: { label: string; incidents: Incident[] }[] = [];
  for (const incident of [...incidents].sort((a, b) => b.startedAt.localeCompare(a.startedAt))) {
    const label = formatMonth(incident.startedAt);
    const month = months.at(-1);
    if (month?.label === label) month.incidents.push(incident);
    else months.push({ label, incidents: [incident] });
  }
  return months;
}

function checkedText(checkedAt: string | null, now: string) {
  if (checkedAt === null) return "هنوز بررسی نشده است";
  const sameDay = checkedAt.slice(0, 10) === now.slice(0, 10);
  const text = `آخرین بررسی: ${sameDay ? formatTime(checkedAt) : formatDayTime(checkedAt)}`;
  return Date.parse(now) - Date.parse(checkedAt) > LATE_CHECK_MS ? `${text} · بررسی با تأخیر انجام می‌شود` : text;
}

export function StatusPage(props: StatusPageProps) {
  const [range, setRange] = createSignal<Range>(90);
  const incidents = () => props.status.incidents;
  const states = createMemo(() =>
    props.status.services.map((service) => currentState(service, incidents(), props.now)),
  );
  const overall = () =>
    states().reduce<StatusState | null>((worst, state) => (state ? worseState(worst ?? state, state) : worst), null);
  const affected = () => states().filter((state) => state !== null && state !== "operational").length;
  const notices = createMemo(() =>
    incidents()
      .filter(
        (incident) =>
          isActive(incident, props.now) ||
          (incident.kind === "maintenance" && Date.parse(incident.startedAt) > Date.parse(props.now)),
      )
      .sort((a, b) => a.startedAt.localeCompare(b.startedAt)),
  );
  const history = createMemo(() =>
    byMonth(incidents().filter((incident) => !notices().includes(incident) && incident.resolvedAt !== null)),
  );
  const rows = createMemo(() =>
    SERVICES.flatMap((info) => {
      const service = props.status.services.find((item) => item.id === info.id);
      return service ? [{ info, service, days: serviceDays(service, incidents(), range(), props.now) }] : [];
    }),
  );

  return (
    <div class="status-page" dir="rtl">
      <header class="status-header">
        <a class="status-brand" href={SITE_URL} aria-label="صفحه اصلی KiyaCodBots">
          <AppLogo variant="production" class="status-brand-logo" />
          <span>KiyaCodBots</span>
        </a>
      </header>

      <main class="status-main">
        <header class="status-hero">
          <h1 class="status-title">وضعیت سرویس‌های KiyaCodBots</h1>
          <div class="status-hero-actions">
            <a class="status-button" href="feed.xml" type="application/atom+xml">
              <Rss class="status-button-icon" aria-hidden="true" />
              فید RSS
            </a>
            <a class="status-button" data-icon="github" href={ISSUES_URL}>
              پیگیری اختلال‌ها
            </a>
          </div>
        </header>

        <section class="status-card status-banner" data-state={overall() ?? "none"} aria-label="وضعیت فعلی">
          <StateDot state={overall()} />
          <h2 class="status-banner-title">
            {overall() === null
              ? "در انتظار نخستین بررسی"
              : overall() === "operational"
                ? "همه سرویس‌ها فعال و پایدار هستند"
                : `${affected()} از ${SERVICES.length} سرویس تحت تأثیر است`}
          </h2>
          <span class="status-muted">{checkedText(props.status.checkedAt, props.now)}</span>
        </section>

        <Show when={notices().length > 0}>
          <div class="status-stack">
            <For each={notices()}>
              {(incident) => (
                <article class="status-card status-notice" data-state={incident.impact}>
                  <div class="status-notice-head">
                    <h3 class="status-notice-title">
                      <StateDot state={incident.impact} />
                      <a class="status-link" href={incident.url}>
                        {incident.title}
                      </a>
                    </h3>
                    <p class="status-muted">{incidentWhen(incident, props.now)}</p>
                    <ServiceTags ids={incident.components} />
                  </div>
                  <UpdateList updates={incident.updates} state={incident.impact} />
                </article>
              )}
            </For>
          </div>
        </Show>

        <section class="status-section" aria-labelledby="status-services">
          <div class="status-section-head">
            <h2 id="status-services" class="status-section-title">
              سرویس‌ها
            </h2>
            <RangeToggle range={range()} onChange={setRange} />
          </div>
          <ul class="status-card status-services">
            <For each={rows()}>
              {(row, index) => (
                <li class="status-service">
                  <div class="status-service-head">
                    <div>
                      <h3 class="status-service-name">{row.info.name}</h3>
                      <p class="status-service-description">{row.info.description}</p>
                    </div>
                    <StateLabel state={states()[index()] ?? null} />
                  </div>
                  <DayBars days={row.days} name={row.info.name} range={range()} />
                  <div class="status-bars-foot">
                    <span>{range()} روز گذشته</span>
                    <strong>{formatUptime(uptimePercent(row.days))} پایداری</strong>
                    <span>امروز</span>
                  </div>
                </li>
              )}
            </For>
          </ul>
        </section>

        <section class="status-section" aria-labelledby="status-history">
          <div class="status-section-head">
            <h2 id="status-history" class="status-section-title">
              اختلال‌های گذشته
            </h2>
          </div>
          <Show
            when={history().length > 0}
            fallback={<p class="status-card status-empty status-muted">در ۹۰ روز گذشته اختلالی ثبت نشده است.</p>}
          >
            <For each={history()}>
              {(month) => (
                <div class="status-month">
                  <h3 class="status-month-title">{month.label}</h3>
                  <ul>
                    <For each={month.incidents}>{(incident) => <HistoryRow incident={incident} now={props.now} />}</For>
                  </ul>
                </div>
              )}
            </For>
          </Show>
        </section>
      </main>

      <footer class="status-footer">
        <a class="status-link" href={SITE_URL}>
          openbot.run
        </a>
        <span class="status-muted">زمان‌ها بر اساس UTC هستند. این صفحه هر دقیقه به‌روزرسانی می‌شود.</span>
      </footer>
    </div>
  );
}

function dayText(day: StatusDay) {
  if (day.check === null || day.check.checks === 0) return "بدون داده";
  if (day.check.failedMinutes > 0) return `عدم دسترسی به مدت ${formatMinutes(day.check.failedMinutes)}`;
  if (day.check.degradedMinutes > 0) return `کندی به مدت ${formatMinutes(day.check.degradedMinutes)}`;
  return "بدون مشکل";
}

function DayBars(props: { days: readonly StatusDay[]; name: string; range: Range }) {
  const [hover, setHover] = createSignal<number | null>(null);
  const incidentCount = () => new Set(props.days.flatMap((day) => day.incidents.map((item) => item.id))).size;
  const hovered = () => {
    const index = hover();
    return index === null ? undefined : props.days[index];
  };
  const tooltipAt = () => ((hover() ?? 0) + 0.5) / props.days.length;

  return (
    <div
      class="status-bars"
      role="img"
      aria-label={`${props.name}: ${formatUptime(uptimePercent(props.days))} پایداری در ${props.range} روز گذشته، ${incidentCount()} اختلال`}
      onPointerLeave={() => setHover(null)}
    >
      <For each={props.days}>
        {(day, index) => (
          <span
            class="status-bar"
            data-state={day.state ?? "none"}
            data-hover={hover() === index() ? "" : undefined}
            onPointerEnter={() => setHover(index())}
          />
        )}
      </For>
      <Show when={hovered()}>
        {(day) => (
          <div
            class="status-tooltip"
            aria-hidden="true"
            style={{ left: `${tooltipAt() * 100}%`, "--status-tooltip-at": String(tooltipAt()) }}
          >
            <p class="status-tooltip-date">{formatLongDay(day().date)}</p>
            <Show when={day().incidents.length > 0} fallback={<p class="status-muted">{dayText(day())}</p>}>
              <For each={day().incidents}>
                {(incident) => (
                  <p class="status-state" data-state={incident.impact}>
                    {incident.title}
                  </p>
                )}
              </For>
            </Show>
          </div>
        )}
      </Show>
    </div>
  );
}

function HistoryRow(props: { incident: Incident; now: string }) {
  const [open, setOpen] = createSignal(false);
  const bodyId = createUniqueId();
  return (
    <li class="status-incident" data-state={props.incident.impact}>
      <button
        type="button"
        class="status-incident-title"
        aria-expanded={open() ? "true" : "false"}
        aria-controls={bodyId}
        onClick={() => setOpen((value) => !value)}
      >
        <StateDot state={props.incident.impact} />
        {props.incident.title}
        <ChevronDown class="status-incident-chevron" aria-hidden="true" />
      </button>
      <p class="status-muted status-incident-meta">
        {incidentWhen(props.incident, props.now)} · {props.incident.components.map(serviceName).join(", ")}
      </p>
      <Show when={open()}>
        <div id={bodyId} class="status-incident-body">
          <UpdateList updates={props.incident.updates} state={props.incident.impact} />
          <a class="status-link" href={props.incident.url}>
            مشاهده گزارش
          </a>
        </div>
      </Show>
    </li>
  );
}
