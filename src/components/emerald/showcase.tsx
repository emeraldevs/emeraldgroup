import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircuitBoard,
  Database,
  Layers3,
  Network,
  Workflow,
} from "lucide-react";
import { content } from "./content";
import { useLanguage } from "./language";
import type { CompanyKind } from "./experience-content";

type ExplorationContent = typeof content.en.exploration;
type HealthDemoContent = ExplorationContent["healthDemo"];
type SystemsDemoContent = ExplorationContent["systemsDemo"];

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
  const activeAppointment = copy.appointments[selectedAppointment] ?? copy.appointments[0];
  const activeJourney = copy.journeySteps[journeyStep] ?? copy.journeySteps[0];
  const indicators = period === "day" ? [18, 12, 7] : [76, 62, 44];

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
          SANDBOX / 01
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
                <p className="demo-feedback" aria-live="polite">
                  <Check size={14} />
                  {activeAppointment.name} · {activeAppointment.type} · {activeAppointment.status}
                </p>
              )}
            </div>
          )}
          {tab === "journey" && activeJourney && (
            <div className="journey-demo-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">CARE PATH / 0{journeyStep + 1}</span>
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
                <span>STEP 0{journeyStep + 1}</span>
                <h3>{activeJourney.title}</h3>
                <p>{activeJourney.copy}</p>
              </div>
            </div>
          )}
          {tab === "indicators" && (
            <div className="indicator-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">SERVICE VIEW / DEMO</span>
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
              <div className="indicator-bars">
                {copy.indicatorLabels.map((label, index) => (
                  <div className="indicator-bar" key={label}>
                    <div className="indicator-value">
                      <span>{period === "day" ? [18, 12, 7][index] : [76, 62, 44][index]}</span>
                      <small>{label}</small>
                    </div>
                    <div className="bar-track">
                      <i style={{ height: `${indicators[index]}%` }} />
                    </div>
                  </div>
                ))}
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
  const [load, setLoad] = useState(40);
  const activeModule = copy.architectureModules[module] ?? copy.architectureModules[0];
  const activeFlow = copy.integrationSteps[flowStep] ?? copy.integrationSteps[0];
  const serviceUnits = Math.max(1, Math.ceil(load / 20));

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
          SANDBOX / 02
        </div>
      </div>
      <div className="demo-console">
        <DemoTabs tabs={copy.tabs} active={tab} onChange={setTab} label={copy.title} />
        <div className="demo-content">
          {tab === "architecture" && activeModule && (
            <div className="architecture-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">SYSTEM BLUEPRINT / DEMO</span>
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
                  <span className="micro-label">MODULE 0{module + 1}</span>
                  <h3>{activeModule.title}</h3>
                  <p>{activeModule.copy}</p>
                  <div className="module-status">
                    <i />
                    CONNECTED IN MODEL
                  </div>
                </div>
              </div>
            </div>
          )}
          {tab === "integration" && activeFlow && (
            <div className="integration-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">EVENT ROUTING / DEMO</span>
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
                  <span className="micro-label">FLOW EVENT / 0{flowStep + 1}</span>
                  <h3>{activeFlow.title}</h3>
                  <p>{activeFlow.copy}</p>
                </div>
                <span className="event-status">SIMULATED</span>
              </div>
            </div>
          )}
          {tab === "automation" && (
            <div className="automation-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">RULE ENGINE / DEMO</span>
                  <h3>{copy.automationTitle}</h3>
                </div>
                <span className="demo-index">RULE 01</span>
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
              <div
                className={`automation-result ${automation ? "is-active" : ""}`}
                aria-live="polite"
              >
                <span className="automation-source">INCOMING REQUEST</span>
                <ArrowRight size={17} />
                <div className="automation-destination">
                  <Check size={15} />
                  {automation ? copy.automationAfter : copy.automationBefore}
                </div>
              </div>
            </div>
          )}
          {tab === "scale" && (
            <div className="scale-panel">
              <div className="demo-panel-title">
                <div>
                  <span className="micro-label">LOAD MODEL / SIMULATED</span>
                  <h3>{copy.scaleTitle}</h3>
                </div>
                <span className="demo-index">TEST / 0{serviceUnits}</span>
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
                  <div className="scale-units">
                    {Array.from({ length: 5 }, (_, index) => (
                      <i key={index} className={index < serviceUnits ? "is-active" : ""} />
                    ))}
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
