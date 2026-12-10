import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Compass,
  Layers3,
  Lightbulb,
  MoveUpRight,
  ShieldCheck,
} from "lucide-react";

const units = [
  {
    id: "advisory",
    number: "01",
    icon: Compass,
    title: "Advisory",
    description:
      "Find clarity in the moments that matter. Align leadership around evidence, priorities, and the next right move.",
    link: "Explore advisory",
  },
  {
    id: "delivery",
    number: "02",
    icon: Layers3,
    title: "Delivery",
    description:
      "Turn decisions into outcomes with focused teams, practical governance, and work that moves the business forward.",
    link: "Explore delivery",
  },
  {
    id: "products",
    number: "03",
    icon: BarChart3,
    title: "Products",
    description:
      "Make complex work easier to see, understand, and improve with purpose-built decision intelligence tools.",
    link: "Explore products",
  },
  {
    id: "insights",
    number: "04",
    icon: Lightbulb,
    title: "Insights",
    description:
      "Explore practical perspectives for leaders navigating readiness, transformation, and organizational change.",
    link: "Explore insights",
  },
];

const signals = [
  { label: "Evidence", value: "Signals from across the business", color: "bg-blue-400" },
  { label: "Insight", value: "A clear view of what matters", color: "bg-emerald" },
  { label: "Decision", value: "Confident action, with context", color: "bg-white" },
];

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-mist" id="home">
      <div className="mx-auto grid max-w-[1260px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-[104px] xl:px-0">
        <div className="relative z-10">
          <p className="eyebrow mb-6">
            <span className="h-px w-7 bg-qualessa" />
            DECISION INTELLIGENCE FOR WHAT&apos;S NEXT
          </p>
          <h1 className="max-w-[700px] text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] text-navy sm:text-[54px] lg:text-[64px] lg:leading-[1.09]">
            Better business decisions start with{" "}
            <span className="text-qualessa">better intelligence.</span>
          </h1>
          <p className="mt-6 max-w-[570px] text-base leading-7 text-slate sm:text-[17px] sm:leading-8">
            We help leaders turn complexity into clarity—bringing evidence, people, and strategy
            together to make decisions that move business forward.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="button-primary" href="#contact">
              Start a conversation <ArrowUpRight size={16} />
            </a>
            <a className="button-secondary" href="#about">
              Discover Qualessa <ArrowRight size={16} />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 border-t border-line pt-5">
            <div className="flex -space-x-2">
              {["bg-[#9BB6D3]", "bg-[#7188A3]", "bg-[#CEDAEA]"].map((color) => (
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 place-items-center rounded-full border-2 border-mist ${color}`}
                  key={color}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
                </span>
              ))}
            </div>
            <p className="text-xs leading-5 text-slate">
              A trusted partner for leaders<br className="sm:hidden" /> making change matter.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-ice/70 blur-3xl" />
          <div className="relative rounded-[18px] border border-deep-line bg-panel p-5 text-white shadow-card sm:p-7">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  THE QUALESSA DIFFERENCE
                </p>
                <h2 className="mt-3 text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
                  From evidence to action.
                </h2>
                <p className="mt-2 max-w-[310px] text-sm leading-6 text-slate-300">
                  A connected view of the decisions that shape what comes next.
                </p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-deep-line bg-white/[0.04] text-blue-300">
                <BarChart3 size={19} />
              </span>
            </div>
            <div className="mt-7 space-y-3">
              {signals.map((signal, index) => (
                <div
                  className="flex items-center gap-3 rounded-lg border border-deep-line bg-white/[0.035] p-3.5"
                  key={signal.label}
                >
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${signal.color}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold">{signal.label}</p>
                      <span className="font-mono text-[10px] text-slate-400">0{index + 1}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{signal.value}</p>
                  </div>
                  {index < 2 && <ChevronRight className="text-slate-500" size={16} />}
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-deep-line pt-4">
              <span className="text-[11px] text-slate-300">A better way to move forward</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald">
                Clarity, connected <Check size={13} />
              </span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-card sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-ice text-qualessa">
              <ShieldCheck size={18} />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-navy">Confidence to act</p>
              <p className="mt-0.5 text-[10px] text-slate">Built on better evidence</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-y border-line bg-white">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8 lg:py-5 xl:px-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate">
            One connected approach
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate sm:gap-x-9">
            {units.map((unit) => (
              <a className="transition-colors hover:text-qualessa" href={`#${unit.id}`} key={unit.id}>
                {unit.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExecutiveChallenge() {
  const challenges = [
    {
      number: "01",
      title: "Complexity keeps growing",
      text: "More data and more technology don’t always make the decision clearer.",
    },
    {
      number: "02",
      title: "Evidence gets fragmented",
      text: "Teams often see different parts of the picture—and act on different assumptions.",
    },
    {
      number: "03",
      title: "Change needs alignment",
      text: "Progress depends on people understanding what matters and what to do next.",
    },
  ];

  return (
    <section className="section-pad bg-white">
      <div className="mx-auto grid max-w-[1260px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 xl:px-0">
        <div>
          <p className="eyebrow">01 / THE EXECUTIVE CHALLENGE</p>
          <h2 className="section-title mt-5">
            Most organizations don&apos;t have a technology problem.
          </h2>
          <p className="mt-5 max-w-[450px] text-[15px] leading-7 text-slate">
            They have a decision problem. Better outcomes start when leaders can see the whole
            picture—and confidently decide what happens next.
          </p>
          <a className="text-link mt-6" href="#advisory">
            See how we help <ArrowRight size={15} />
          </a>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {challenges.map((challenge) => (
            <article className="grid gap-3 py-5 sm:grid-cols-[56px_1fr] sm:gap-5" key={challenge.number}>
              <span className="font-mono text-xs font-medium text-qualessa">{challenge.number}</span>
              <div>
                <h3 className="text-base font-semibold tracking-[-0.02em] text-navy">
                  {challenge.title}
                </h3>
                <p className="mt-1.5 max-w-[530px] text-sm leading-6 text-slate">{challenge.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BusinessUnits() {
  return (
    <section className="section-pad bg-mist">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 xl:px-0">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <div className="max-w-[650px]">
            <p className="eyebrow">02 / HOW WE HELP</p>
            <h2 className="section-title mt-5">Four ways to improve decisions.</h2>
          </div>
          <p className="max-w-[350px] text-sm leading-6 text-slate">
            The right expertise at the right moment—connected to the outcomes your business needs.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {units.map(({ id, number, icon: Icon, title, description, link }) => (
            <article
              className="group flex min-h-[280px] flex-col rounded-xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-card sm:p-6"
              id={id}
              key={id}
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-ice text-qualessa">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className="font-mono text-[11px] text-muted">{number}</span>
              </div>
              <h3 className="mt-7 text-lg font-semibold tracking-[-0.03em] text-navy">{title}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-6 text-slate">{description}</p>
              <a className="text-link mt-5 text-xs" href="#contact">
                {link} <ArrowUpRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyQualessa() {
  const traditional = [
    "Measure script completion and defect counts.",
    "Treat sign-off as the finish line.",
    "Start the next release with fragmented knowledge.",
  ];
  const qualessa = [
    "Evaluate real workflows and unresolved risk.",
    "Make readiness an accountable business decision.",
    "Preserve what teams learn for the next release.",
  ];

  return (
    <section className="section-pad bg-white" id="about">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 xl:px-0">
        <div className="max-w-[710px]">
          <p className="eyebrow">03 / THE DIFFERENCE</p>
          <h2 className="section-title mt-5">Why Qualessa</h2>
          <p className="mt-4 text-[15px] leading-7 text-slate">
            Shift the focus from activity and sign-off to evidence, operational understanding, and
            accountable decisions.
          </p>
        </div>
        <div className="mt-9 grid gap-4 rounded-xl border border-line p-2 sm:grid-cols-2 sm:p-2.5">
          <div className="rounded-lg bg-mist p-5 sm:p-6">
            <p className="text-sm font-semibold text-navy">Traditional approach</p>
            <ul className="mt-4 space-y-3">
              {traditional.map((item) => (
                <li className="flex gap-2.5 text-[13px] leading-5 text-slate" key={item}>
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-[#EAF1FC] p-5 sm:p-6">
            <p className="text-sm font-semibold text-navy">Qualessa approach</p>
            <ul className="mt-4 space-y-3">
              {qualessa.map((item) => (
                <li className="flex gap-2.5 text-[13px] leading-5 text-slate" key={item}>
                  <Check className="mt-0.5 shrink-0 text-qualessa" size={15} strokeWidth={2.2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProduct() {
  const stages = [
    { number: "01", name: "Plan", description: "Model business workflows and prioritize risk." },
    { number: "02", name: "Explore", description: "Follow real scenarios and capture evidence in context." },
    { number: "03", name: "Learn", description: "Turn discoveries into readiness intelligence." },
  ];

  return (
    <section className="bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 xl:px-0">
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-9 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-14" id="products">
          <div aria-hidden="true" className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/[0.07]" />
          <div aria-hidden="true" className="absolute -right-8 -top-16 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="relative z-10 max-w-[650px]">
            <p className="eyebrow text-blue-300">04 / FEATURED PRODUCT</p>
            <h2 className="mt-5 text-[34px] font-semibold tracking-[-0.045em] sm:text-[44px]">
              Project Ashlar
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              A new operating system for user acceptance testing.
            </p>
            <p className="mt-4 max-w-[550px] text-sm leading-6 text-slate-300">
              Bring business workflows, evidence, and readiness into one connected view. Make
              acceptance decisions with confidence—not guesswork.
            </p>
          </div>
          <div className="relative z-10 mt-8 grid gap-3 sm:grid-cols-3">
            {stages.map((stage) => (
              <article
                className="rounded-lg border border-deep-line bg-white/[0.045] p-4 sm:p-5"
                key={stage.number}
              >
                <p className="font-mono text-[10px] font-medium text-blue-300">{stage.number} / {stage.name.toUpperCase()}</p>
                <h3 className="mt-3 text-sm font-semibold">{stage.name}</h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-300">{stage.description}</p>
              </article>
            ))}
          </div>
          <div className="relative z-10 mt-7 flex flex-wrap items-center gap-4">
            <a className="button-light" href="#contact">
              Explore Project Ashlar <ArrowUpRight size={15} />
            </a>
            <span className="text-xs text-slate-300">Built for better readiness decisions</span>
          </div>
          <MoveUpRight aria-hidden="true" className="absolute bottom-8 right-8 hidden text-white/10 sm:block" size={108} strokeWidth={0.8} />
        </div>
      </div>
    </section>
  );
}

export function InsightsPreview() {
  const articles = [
    {
      category: "DECISION INTELLIGENCE",
      title: "Better business decisions start with better intelligence",
      date: "6 min read",
    },
    {
      category: "LEADERSHIP",
      title: "Turn complexity into clarity—and make the next move count",
      date: "8 min read",
    },
    {
      category: "READINESS",
      title: "The questions leaders should ask before they sign off",
      date: "5 min read",
    },
  ];

  return (
    <section className="section-pad bg-mist" id="insights">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 xl:px-0">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">05 / IDEAS &amp; PERSPECTIVES</p>
            <h2 className="section-title mt-5">Ideas for leaders who own the decision.</h2>
          </div>
          <a className="text-link" href="#contact">
            View all insights <ArrowRight size={15} />
          </a>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {articles.map((article, index) => (
            <article className="group flex min-h-[235px] flex-col rounded-xl border border-line bg-white p-5 sm:p-6" key={article.title}>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold tracking-[0.13em] text-qualessa">{article.category}</span>
                <span className="font-mono text-[10px] text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-8 max-w-[330px] text-lg font-semibold leading-6 tracking-[-0.03em] text-navy">
                {article.title}
              </h3>
              <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
                <span className="text-xs text-slate">{article.date}</span>
                <a aria-label={`Read: ${article.title}`} className="grid h-8 w-8 place-items-center rounded-full border border-line text-slate transition-colors group-hover:border-qualessa group-hover:bg-qualessa group-hover:text-white" href="#contact">
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20" id="contact">
      <div className="relative mx-auto max-w-[1260px] overflow-hidden rounded-2xl bg-panel px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
        <div aria-hidden="true" className="absolute -right-8 -top-20 h-72 w-72 rounded-full border border-white/[0.08]" />
        <div aria-hidden="true" className="absolute -right-16 -top-28 h-96 w-96 rounded-full border border-white/[0.06]" />
        <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-[700px]">
            <p className="eyebrow text-blue-300">MAKE THE NEXT DECISION COUNT</p>
            <h2 className="mt-5 text-[32px] font-semibold leading-tight tracking-[-0.04em] sm:text-[40px]">
              Ready to improve your readiness decisions?
            </h2>
            <p className="mt-3 max-w-[560px] text-sm leading-6 text-slate-300">
              Let&apos;s talk about the challenges in front of you—and how to move forward with
              confidence.
            </p>
          </div>
          <a className="button-light relative shrink-0" href="mailto:hello@qualessa.com">
            Start a conversation <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1260px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] xl:px-0">
        <div>
          <a className="inline-flex items-center gap-2.5" href="#home">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy">
              <span className="h-3 w-3 rotate-45 rounded-[2px] border-2 border-white" />
            </span>
            <span className="text-[19px] font-semibold tracking-[-0.045em] text-navy">qualessa</span>
          </a>
          <p className="mt-4 max-w-[245px] text-xs leading-5 text-slate">
            Better business decisions start with better intelligence.
          </p>
        </div>
        <FooterGroup title="Explore" links={[["Advisory", "#advisory"], ["Delivery", "#delivery"], ["Products", "#products"]]} />
        <FooterGroup title="Discover" links={[["About Qualessa", "#about"], ["Insights", "#insights"], ["Contact", "#contact"]]} />
        <div>
          <p className="text-xs font-semibold text-navy">Get in touch</p>
          <a className="mt-3 inline-flex items-center gap-1 text-xs text-slate hover:text-qualessa" href="mailto:hello@qualessa.com">
            hello@qualessa.com <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-2 px-5 py-4 text-[10px] text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8 xl:px-0">
          <p>© {new Date().getFullYear()} Qualessa. All rights reserved.</p>
          <div className="flex gap-5">
            <a className="hover:text-qualessa" href="#privacy">Privacy</a>
            <a className="hover:text-qualessa" href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, links }) {
  return (
    <div>
      <p className="text-xs font-semibold text-navy">{title}</p>
      <div className="mt-3 flex flex-col gap-2.5">
        {links.map(([label, href]) => (
          <a className="w-fit text-xs text-slate hover:text-qualessa" href={href} key={label}>
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
