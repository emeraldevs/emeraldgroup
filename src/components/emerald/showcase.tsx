import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  CircleCheck,
  CircuitBoard,
  Clock3,
  Database,
  Layers3,
  MapPin,
  Network,
  UserRound,
  Workflow,
} from "lucide-react";
import { content } from "./content";
import { useLanguage } from "./language";
import type { CompanyKind } from "./experience-content";

type ExplorationContent = typeof content.en.exploration;
type HealthDemoContent = ExplorationContent["healthDemo"];
type SystemsDemoContent = ExplorationContent["systemsDemo"];
type IndicatorMetric = "appointments" | "completed" | "followUps" | "completionRate";

const indicatorTotals = {
  day: { appointments: 18, completed: 12, followUps: 7 },
  week: { appointments: 76, completed: 62, followUps: 44 },
} as const;

const indicatorSeries = {
  day: {
    appointments: [2, 4, 7, 11, 15, 18],
    completed: [0, 1, 3, 6, 9, 12],
    followUps: [0, 0, 1, 3, 5, 7],
    completionRate: [0, 25, 43, 55, 60, 67],
  },
  week: {
    appointments: [7, 15, 24, 34, 45, 61, 76],
    completed: [5, 11, 19, 29, 39, 51, 62],
    followUps: [2, 5, 10, 16, 23, 32, 44],
    completionRate: [71, 73, 79, 85, 87, 84, 82],
  },
} satisfies Record<"day" | "week", Record<IndicatorMetric, number[]>>;

export function JourneyRail({
  items,
  label,
}: {
  items: ExplorationContent["rail"];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    if (!("IntersectionObserver" in window)) {
      setActive(sections[0]?.id ?? "");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="journey-rail" aria-label={label}>
      {items.map(({ id, label }, index) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          aria-label={label}
          title={label}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
        </a>
      ))}
    </nav>
  );
}

function MiniPreview({ copy, company }: { copy: ExplorationContent; company: CompanyKind }) {
  const health = company === "health";
  return (
    <div className={`mini-preview mini-preview-${company}`}>
      <div className="mini-preview-top">
        <i className="status-dot" />
        <span>{health ? copy.healthPreviewSignal : copy.systemsPreviewSignal}</span>
        <span>DEMO 0{health ? "1" : "2"}</span>
      </div>
      {health ? (
        <>
          <div className="mini-agenda">
            {copy.healthDemo.appointments.map((appointment, index) => (
              <div
                className={index === 0 ? "mini-agenda-row is-current" : "mini-agenda-row"}
                key={appointment.time}
              >
                <time>{appointment.time}</time>
                <span>
                  <b>{appointment.type}</b>
                  <small>{appointment.status}</small>
                </span>
                <i />
              </div>
            ))}
          </div>
          <div className="mini-preview-stats">
            <span>
              <b>12</b>
              {copy.previewFirstMetric}
            </span>
            <span>
              <b>04</b>
              {copy.previewSecondMetric}
            </span>
          </div>
        </>
      ) : (
        <>
          <div className="mini-flow">
            {[Network, CircuitBoard, Workflow, Database].map((Icon, index) => (
              <div key={index}>
                <Icon size={17} />
                <i />
              </div>
            ))}
          </div>
          <div className="mini-flow-log">
            <span>API / 200</span>
            <span>RULES / MATCH</span>
            <span>SYNC / READY</span>
          </div>
          <div className="mini-preview-stats">
            <span>
              <b>04</b>
              {copy.previewSecondMetric}
            </span>
            <span>
              <b>99.9%</b>FLOW STATUS
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export function HomeExploration() {
  const { language } = useLanguage();
  const copy = content[language].exploration;
  const [preview, setPreview] = useState<CompanyKind>("health");
  const [challenge, setChallenge] = useState<CompanyKind>("health");
  const [methodStep, setMethodStep] = useState(0);
  const activeMethod = copy.methodSteps[methodStep] ?? copy.methodSteps[0];

  return (
    <>
      <JourneyRail items={copy.rail} label={copy.journeyLabel} />
      <section id="showcases" className="showcase-section" data-reveal>
        <div className="showcase-heading">
          <div>
            <span className="eyebrow">{copy.showcaseEyebrow}</span>
            <h2>{copy.showcaseTitle}</h2>
            <p>{copy.showcaseDescription}</p>
          </div>
          <span className="section-number">03 — INTERACTIVE LAB</span>
        </div>
        <div className="showcase-switch" role="group" aria-label={copy.showcaseTitle}>
          {(["health", "systems"] as const).map((company) => (
            <button
              key={company}
              aria-pressed={preview === company}
              onClick={() => setPreview(company)}
            >
              {company === "health" ? <Activity size={16} /> : <Layers3 size={16} />}
              {company === "health" ? copy.healthPreviewTitle : copy.systemsPreviewTitle}
              <ChevronRight size={14} />
            </button>
          ))}
        </div>
        <div className="showcase-preview" aria-live="polite">
          <MiniPreview copy={copy} company={preview} />
          <div className="showcase-preview-copy">
            <span className="micro-label">
              {preview === "health" ? copy.healthPreviewSignal : copy.systemsPreviewSignal}
            </span>
            <h3>{preview === "health" ? copy.healthPreviewTitle : copy.systemsPreviewTitle}</h3>
            <p>{preview === "health" ? copy.healthPreviewCopy : copy.systemsPreviewCopy}</p>
            <Link
              className="text-button"
              to={preview === "health" ? "/health" : "/systems"}
              hash="showcase"
            >
              {copy.previewOpen}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section id="challenges" className="challenge-section" data-reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">{copy.challengeEyebrow}</span>
            <h2>{copy.challengeTitle}</h2>
          </div>
        </div>
        <p className="section-intro">{copy.challengeDescription}</p>
        <div className="challenge-grid">
          {(["health", "systems"] as const).map((company) => {
            const selected = challenge === company;
            return (
              <button
                key={company}
                className={`challenge-card ${selected ? "is-selected" : ""}`}
                aria-pressed={selected}
                onClick={() => setChallenge(company)}
              >
                <span className="challenge-icon">
                  {company === "health" ? <Activity size={20} /> : <Layers3 size={20} />}
                </span>
                <span className="micro-label">
                  {company === "health" ? "EMERALD HEALTH" : "EMERALD SYSTEMS"}
                </span>
                <strong>
                  {company === "health" ? copy.challengeHealthTitle : copy.challengeSystemsTitle}
                </strong>
                <span>
                  {company === "health" ? copy.challengeHealthCopy : copy.challengeSystemsCopy}
                </span>
              </button>
            );
          })}
        </div>
        <Link
          className="primary-button challenge-link"
          to={challenge === "health" ? "/health" : "/systems"}
          hash="showcase"
        >
          {copy.challengeOpen}
          <ArrowRight size={16} />
        </Link>
      </section>

      <section id="method" className="method-section" data-reveal>
        <div className="method-intro">
          <span className="eyebrow">{copy.methodEyebrow}</span>
          <h2>{copy.methodTitle}</h2>
          <p>{copy.methodDescription}</p>
        </div>
        <div className="method-explorer">
          <div className="method-steps" role="group" aria-label={copy.methodTitle}>
            {copy.methodSteps.map((step, index) => (
              <button
                key={step.title}
                aria-pressed={methodStep === index}
                onClick={() => setMethodStep(index)}
              >
                <span>0{index + 1}</span>
                <strong>{step.title}</strong>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
          {activeMethod && (
            <div className="method-detail" aria-live="polite">
              <span>0{methodStep + 1} / 04</span>
              <h3>{activeMethod.title}</h3>
              <p>{activeMethod.copy}</p>
              <div className="method-progress">
                <i style={{ width: `${((methodStep + 1) / copy.methodSteps.length) * 100}%` }} />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function DemoTabs<T extends string>({
  tabs,
  active,
  onChange,
  label,
}: {
  tabs: Record<T, string>;
  active: T;
  onChange: (tab: T) => void;
  label: string;
}) {
  return (
    <div className="demo-tabs" role="group" aria-label={label}>
      {(Object.keys(tabs) as T[]).map((tab) => (
        <button key={tab} aria-pressed={active === tab} onClick={() => onChange(tab)}>
          {tabs[tab]}
        </button>
      ))}
    </div>
  );
}

function HealthDemo({ copy }: { copy: HealthDemoContent }) {
  const [tab, setTab] = useState<keyof HealthDemoContent["tabs"]>("agenda");
  const [day, setDay] = useState<"today" | "tomorrow">("today");
  const [selectedAppointment, setSelectedAppointment] = useState(0);
  const [journeyStep, setJourneyStep] = useState(0);
  const [period, setPeriod] = useState<"day" | "week">("day");
  const [selectedMetric, setSelectedMetric] = useState<IndicatorMetric>("appointments");
  const activeAppointment = copy.appointments[selectedAppointment] ?? copy.appointments[0];
  const activeJourney = copy.journeySteps[journeyStep] ?? copy.journeySteps[0];
  const totals = indicatorTotals[period];
  const completionRate = Math.round((totals.completed / totals.appointments) * 100);
  const changes = period === "day" ? copy.indicatorChangesDay : copy.indicatorChangesWeek;
  const activeSeries = indicatorSeries[period][selectedMetric];
  const chartMaximum = selectedMetric === "completionRate" ? 100 : period === "day" ? 20 : 80;
  const chartPoints = activeSeries.map((value, index) => ({
    x: 24 + (index * 592) / (activeSeries.length - 1),
    y: 126 - (value / chartMaximum) * 104,
  }));
  const chartLine = chartPoints.map(({ x, y }) => `${x},${y}`).join(" ");
  const chartArea = `24,126 ${chartLine} 616,126`;
  const currentMetricValue =
    selectedMetric === "completionRate" ? completionRate : totals[selectedMetric];
  const metricCards = [
    {
      key: "appointments" as const,
      label: copy.indicatorLabels[0] ?? "",
      value: totals.appointments,
      change: changes[0] ?? "",
      Icon: CalendarDays,
    },
    {
      key: "completed" as const,
      label: copy.indicatorLabels[1] ?? "",
      value: totals.completed,
      change: changes[1] ?? "",
      Icon: CircleCheck,
    },
    {
      key: "followUps" as const,
      label: copy.indicatorLabels[2] ?? "",
      value: totals.followUps,
      change: changes[2] ?? "",
      Icon: Clock3,
    },
    {
      key: "completionRate" as const,
      label: copy.indicatorCompletionRateLabel,
      value: completionRate,
      change: changes[3] ?? "",
      Icon: Activity,
    },
  ];
  const selectedMetricLabel =
    metricCards.find((metric) => metric.key === selectedMetric)?.label ??
    copy.indicatorCompletionRateLabel;
  const timeline = period === "day" ? copy.indicatorDayTimeline : copy.indicatorWeekTimeline;
  const chartSummary = activeSeries
    .map((value, index) => `${timeline[index] ?? ""} ${value}`)
    .join(", ");

  return (
    <section id="showcase" className="company-demo health-demo" data-reveal>
      <div className="demo-heading">
        <div>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className="demo-live-mark">
          <i className="status-dot" />
          <span>{copy.workspaceLabel}</span>
          <span className="demo-state-tag">{copy.workspaceState}</span>
        </div>
      </div>
      <div className="demo-console">
        <DemoTabs tabs={copy.tabs} active={tab} onChange={setTab} label={copy.title} />
        <div className="demo-content">
          {tab === "agenda" && (
            <div className="health-agenda-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">{copy.appointmentTitle}</span>
                  <h3>{day === "today" ? copy.today : copy.tomorrow}</h3>
                </div>
                <div className="segmented-control">
                  <button aria-pressed={day === "today"} onClick={() => setDay("today")}>
                    {copy.today}
                  </button>
                  <button aria-pressed={day === "tomorrow"} onClick={() => setDay("tomorrow")}>
                    {copy.tomorrow}
                  </button>
                </div>
              </div>
              <div className="health-agenda-layout">
                <div className="appointment-list">
                  {copy.appointments.map((appointment, index) => (
                    <button
                      key={appointment.time}
                      className={
                        selectedAppointment === index
                          ? "appointment-row is-selected"
                          : "appointment-row"
                      }
                      aria-pressed={selectedAppointment === index}
                      onClick={() => setSelectedAppointment(index)}
                    >
                      <time>
                        {day === "today"
                          ? appointment.time
                          : `${String(Number(appointment.time.slice(0, 2)) + 1).padStart(2, "0")}${appointment.time.slice(2)}`}
                      </time>
                      <span>
                        <strong>{appointment.name}</strong>
                        <small>{appointment.type}</small>
                      </span>
                      <span className="appointment-status">
                        <i />
                        {appointment.status}
                      </span>
                      <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>
                {activeAppointment && (
                  <aside className="appointment-detail" aria-live="polite">
                    <div className="appointment-detail-heading">
                      <span className="micro-label">{copy.appointmentDetailsTitle}</span>
                      <span className="appointment-status">
                        <i />
                        {activeAppointment.status}
                      </span>
                    </div>
                    <h4>{activeAppointment.name}</h4>
                    <p>{activeAppointment.type}</p>
                    <dl>
                      <div>
                        <dt><UserRound size={14} />{copy.appointmentProfessionalLabel}</dt>
                        <dd>{activeAppointment.professional}</dd>
                      </div>
                      <div>
                        <dt><MapPin size={14} />{copy.appointmentLocationLabel}</dt>
                        <dd>{activeAppointment.location}</dd>
                      </div>
                      <div>
                        <dt><Clock3 size={14} />{copy.appointmentDurationLabel}</dt>
                        <dd>{activeAppointment.duration}</dd>
                      </div>
                    </dl>
                  </aside>
                )}
              </div>
            </div>
          )}
          {tab === "journey" && activeJourney && (
            <div className="journey-demo-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">{copy.journeyStageLabel} / 0{journeyStep + 1}</span>
                  <h3>{copy.journeyTitle}</h3>
                </div>
                <span className="demo-index">0{journeyStep + 1} / 04</span>
              </div>
              <div className="care-path">
                {copy.journeySteps.map((step, index) => (
                  <button
                    key={step.title}
                    className={journeyStep === index ? "is-current" : ""}
                    aria-pressed={journeyStep === index}
                    onClick={() => setJourneyStep(index)}
                  >
                    <span>{journeyStep > index ? <Check size={13} /> : `0${index + 1}`}</span>
                    <strong>{step.title}</strong>
                  </button>
                ))}
              </div>
              <div className="care-path-detail" aria-live="polite">
                <div className="care-path-detail-heading">
                  <span>{copy.journeyStageLabel} 0{journeyStep + 1}</span>
                  <span>{journeyStep + 1} / {copy.journeySteps.length}</span>
                </div>
                <h3>{activeJourney.title}</h3>
                <p>{activeJourney.copy}</p>
                <div className="care-path-meta">
                  <div>
                    <span>{copy.journeyOwnerLabel}</span>
                    <strong>{activeJourney.owner}</strong>
                  </div>
                  <div>
                    <span>{copy.journeyTimingLabel}</span>
                    <strong>{activeJourney.timing}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
          {tab === "indicators" && (
            <div className="indicator-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">{copy.indicatorSectionLabel}</span>
                  <h3>{copy.indicatorTitle}</h3>
                </div>
                <div className="segmented-control">
                  <button aria-pressed={period === "day"} onClick={() => setPeriod("day")}>
                    {copy.indicatorPeriodDay}
                  </button>
                  <button aria-pressed={period === "week"} onClick={() => setPeriod("week")}>
                    {copy.indicatorPeriodWeek}
                  </button>
                </div>
              </div>
              <div className="indicator-kpis">
                {metricCards.map(({ key, label, value, change, Icon }) => (
                  <button
                    className="indicator-kpi"
                    data-metric={key}
                    key={key}
                    aria-pressed={selectedMetric === key}
                    onClick={() => setSelectedMetric(key)}
                  >
                    <span className="indicator-kpi-label"><Icon size={16} />{label}</span>
                    <strong>{value}{key === "completionRate" ? "%" : ""}</strong>
                    <span className="indicator-kpi-change">
                      <ArrowUpRight size={13} />{change}<small>{copy.indicatorCompareLabel}</small>
                    </span>
                  </button>
                ))}
              </div>
              <div className="indicator-analysis">
                <section className="indicator-chart-card" data-metric={selectedMetric}>
                  <div className="indicator-chart-heading">
                    <div>
                      <span className="micro-label">{copy.indicatorTrendTitle}</span>
                      <h4>{selectedMetricLabel}</h4>
                    </div>
                    <span className="indicator-chart-total">
                      {currentMetricValue}{selectedMetric === "completionRate" ? "%" : ""}
                    </span>
                  </div>
                  <p className="indicator-chart-help">{copy.indicatorTrendHelp}</p>
                  <svg
                    className="indicator-chart"
                    viewBox="0 0 640 142"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label={`${selectedMetricLabel}: ${currentMetricValue}${selectedMetric === "completionRate" ? "%" : ""}. ${chartSummary}`}
                  >
                    {[22, 56, 90, 124].map((y) => (
                      <line key={y} x1="24" x2="616" y1={y} y2={y} className="indicator-gridline" />
                    ))}
                    <polygon points={chartArea} className="indicator-chart-area" />
                    <polyline points={chartLine} className="indicator-chart-line" />
                    {chartPoints.map(({ x, y }) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" className="indicator-chart-point" />
                    ))}
                  </svg>
                  <div className="indicator-timeline">
                    {timeline.map((label) => <span key={label}>{label}</span>)}
                  </div>
                  <p className="indicator-data-note">{copy.indicatorDataNote}</p>
                </section>
                <aside className="indicator-workflow-card">
                  <div>
                    <span className="micro-label">{copy.indicatorWorkflowTitle}</span>
                    <strong>{completionRate}%</strong>
                  </div>
                  <div
                    className="indicator-progress"
                    role="progressbar"
                    aria-label={copy.indicatorCompletionRateLabel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={completionRate}
                  >
                    <span style={{ width: `${completionRate}%` }} />
                  </div>
                  <p>{totals.completed} {copy.indicatorCompletedNote} {copy.indicatorOfLabel} {totals.appointments}</p>
                  <div className="indicator-workflow-row">
                    <span><i className="workflow-complete-dot" />{copy.indicatorLabels[1]}</span>
                    <strong>{totals.completed}</strong>
                  </div>
                  <div className="indicator-workflow-row">
                    <span><i className="workflow-open-dot" />{copy.indicatorPendingLabel}</span>
                    <strong>{totals.appointments - totals.completed}</strong>
                  </div>
                  <small>{copy.indicatorPendingNote}</small>
                </aside>
              </div>
            </div>
          )}
          {tab === "record" && (
            <div className="sample-record">
              <div className="record-avatar" aria-hidden="true">
                AM
              </div>
              <div className="record-heading">
                <span className="micro-label">{copy.recordTitle}</span>
                <h3>{copy.recordName}</h3>
              </div>
              <div className="record-fields">
                {copy.recordFields.map((field, index) => (
                  <div key={field}>
                    <span>{field}</span>
                    <strong>{copy.recordValues[index]}</strong>
                  </div>
                ))}
              </div>
              <p className="demo-feedback">
                <Check size={14} />
                {copy.recordNotice}
              </p>
            </div>
          )}
        </div>
      </div>
      <p className="demo-disclaimer">
        <i /> {copy.disclaimer}
      </p>
    </section>
  );
}

function SystemsDemo({ copy }: { copy: SystemsDemoContent }) {
  const [tab, setTab] = useState<keyof SystemsDemoContent["tabs"]>("architecture");
  const [module, setModule] = useState(0);
  const [flowStep, setFlowStep] = useState(0);
  const [automation, setAutomation] = useState(true);
  const [automationVolume, setAutomationVolume] = useState(60);
  const [load, setLoad] = useState(40);
  const activeModule = copy.architectureModules[module] ?? copy.architectureModules[0];
  const activeFlow = copy.integrationSteps[flowStep] ?? copy.integrationSteps[0];
  const serviceUnits = Math.max(1, Math.ceil(load / 20));
  const routedRequests = automation ? Math.round(automationVolume * 0.8) : 0;
  const requestsForReview = automationVolume - routedRequests;

  return (
    <section id="showcase" className="company-demo systems-demo" data-reveal>
      <div className="demo-heading">
        <div>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className="demo-live-mark">
          <i className="status-dot" />
          <span>{copy.workspaceLabel}</span>
          <span className="demo-state-tag">{copy.workspaceState}</span>
        </div>
      </div>
      <div className="demo-console">
        <DemoTabs tabs={copy.tabs} active={tab} onChange={setTab} label={copy.title} />
        <div className="demo-content">
          {tab === "architecture" && activeModule && (
            <div className="architecture-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">{copy.architecturePanelLabel} / {copy.workspaceState}</span>
                  <h3>{copy.architectureTitle}</h3>
                </div>
                <span className="demo-index">0{module + 1} / 04</span>
              </div>
              <div className="architecture-layout">
                <div className="architecture-stack">
                  {copy.architectureModules.map((item, index) => (
                    <button
                      key={item.title}
                      aria-pressed={module === index}
                      onClick={() => setModule(index)}
                    >
                      <span>0{index + 1}</span>
                      <strong>{item.title}</strong>
                      <ArrowRight size={14} />
                    </button>
                  ))}
                </div>
                <div className="architecture-detail" aria-live="polite">
                  <div className="architecture-icon">
                    <Layers3 size={23} />
                  </div>
                  <span className="micro-label">{copy.moduleLabel} 0{module + 1}</span>
                  <h3>{activeModule.title}</h3>
                  <p>{activeModule.copy}</p>
                  <div className="module-status">
                    <i />
                    {copy.moduleConnectedLabel}
                  </div>
                </div>
              </div>
            </div>
          )}
          {tab === "integration" && activeFlow && (
            <div className="integration-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">{copy.integrationPanelLabel} / {copy.workspaceState}</span>
                  <h3>{copy.integrationTitle}</h3>
                </div>
                <span className="demo-index">0{flowStep + 1} / 04</span>
              </div>
              <div className="integration-flow">
                {copy.integrationSteps.map((step, index) => (
                  <button
                    key={step.title}
                    className={flowStep === index ? "is-current" : ""}
                    aria-pressed={flowStep === index}
                    onClick={() => setFlowStep(index)}
                  >
                    <span>{index < flowStep ? <Check size={14} /> : `0${index + 1}`}</span>
                    <strong>{step.title}</strong>
                    {index < copy.integrationSteps.length - 1 && <i />}
                  </button>
                ))}
              </div>
              <div className="integration-detail" aria-live="polite">
                <Network size={20} />
                <div>
                  <span className="micro-label">{copy.integrationEventLabel} / 0{flowStep + 1}</span>
                  <h3>{activeFlow.title}</h3>
                  <p>{activeFlow.copy}</p>
                </div>
                <span className="event-status">{copy.integrationEventState}</span>
              </div>
            </div>
          )}
          {tab === "automation" && (
            <div className="automation-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">{copy.automationPanelLabel} / {copy.workspaceState}</span>
                  <h3>{copy.automationTitle}</h3>
                </div>
                <span className="demo-index">{copy.automationRuleLabel}</span>
              </div>
              <button
                className="automation-toggle"
                aria-pressed={automation}
                onClick={() => setAutomation(!automation)}
              >
                <span className="toggle-track">
                  <i />
                </span>
                <strong>{copy.automationLabel}</strong>
                <small>{automation ? copy.automationOn : copy.automationOff}</small>
              </button>
              <div className="automation-volume-control">
                <label htmlFor="example-automation-volume">
                  <span>{copy.automationVolumeLabel}</span>
                  <strong>{automationVolume} {copy.automationRequestsUnit}</strong>
                </label>
                <input
                  id="example-automation-volume"
                  type="range"
                  min="30"
                  max="120"
                  step="30"
                  value={automationVolume}
                  onChange={(event) => setAutomationVolume(Number(event.target.value))}
                />
                <p>{copy.automationVolumeNote}</p>
              </div>
              <div
                className={`automation-result ${automation ? "is-active" : ""}`}
                aria-live="polite"
              >
                <div className="automation-result-summary">
                  <div>
                    <span>{copy.automationVolumeLabel}</span>
                    <strong>{automationVolume}</strong>
                  </div>
                  <ArrowRight size={17} />
                  <div>
                    <span>{copy.automationRoutedLabel}</span>
                    <strong>{routedRequests}</strong>
                  </div>
                  <div>
                    <span>{copy.automationReviewLabel}</span>
                    <strong>{requestsForReview}</strong>
                  </div>
                </div>
                <p>{automation ? copy.automationAfter : copy.automationBefore}</p>
              </div>
            </div>
          )}
          {tab === "scale" && (
            <div className="scale-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">{copy.scalePanelLabel} / {copy.workspaceState}</span>
                  <h3>{copy.scaleTitle}</h3>
                </div>
                <span className="demo-index">{copy.scaleTestLabel} / 0{serviceUnits}</span>
              </div>
              <div className="scale-layout">
                <div className="scale-control">
                  <label htmlFor="example-load">{copy.scaleLabel}</label>
                  <div className="scale-number">
                    <strong>{load}</strong>
                    <span>{copy.scaleUnits}</span>
                  </div>
                  <input
                    id="example-load"
                    type="range"
                    min="20"
                    max="100"
                    step="20"
                    value={load}
                    onChange={(event) => setLoad(Number(event.target.value))}
                  />
                  <div className="scale-range-labels">
                    <span>20</span>
                    <span>100</span>
                  </div>
                </div>
                <div className="scale-output">
                  <span className="micro-label">{copy.scaleNodes}</span>
                  <strong>{serviceUnits.toString().padStart(2, "0")}</strong>
                  <div className="scale-node-grid" aria-label={copy.scaleActiveUnitsLabel}>
                    {Array.from({ length: 5 }, (_, index) => {
                      const active = index < serviceUnits;
                      return (
                        <div className={active ? "scale-node is-active" : "scale-node"} key={index}>
                          <i />
                          <span>UNIT-0{index + 1}</span>
                          <strong>{active ? copy.scaleUnitActive : copy.scaleUnitStandby}</strong>
                        </div>
                      );
                    })}
                  </div>
                  <div className="scale-capacity-summary">
                    <div>
                      <span>{copy.scaleDemandLabel}</span>
                      <strong>{load}%</strong>
                    </div>
                    <div className="scale-capacity-track" role="progressbar" aria-label={copy.scaleDemandLabel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={load}>
                      <span style={{ width: `${load}%` }} />
                    </div>
                    <div className="scale-capacity-stats">
                      <span>{copy.scaleActiveUnitsLabel}<strong>{serviceUnits} / 5</strong></span>
                      <span>{copy.scaleHeadroomLabel}<strong>{100 - load}%</strong></span>
                    </div>
                  </div>
                  <p>{copy.scaleNote}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="demo-disclaimer">
        <i /> {copy.disclaimer}
      </p>
    </section>
  );
}

export function CompanyShowcase({ company }: { company: CompanyKind }) {
  const { language } = useLanguage();
  const copy = content[language].exploration;
  return company === "health" ? (
    <HealthDemo copy={copy.healthDemo} />
  ) : (
    <SystemsDemo copy={copy.systemsDemo} />
  );
}
