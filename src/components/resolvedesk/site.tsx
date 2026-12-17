import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  CircleCheck,
  CircleX,
  Clock3,
  Copy,
  CreditCard,
  FileText,
  Globe,
  HandCoins,
  Headphones,
  KeyRound,
  Menu,
  MessageCircleMore,
  PackageSearch,
  PackageX,
  Phone,
  Receipt,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import logo from "@/assets/logo.png";
import heroPhoto from "@/assets/rd-check-parcel.jpg";
import supportAgentPhoto from "@/assets/rd-support-agent.jpg";
import deliveryDoorPhoto from "@/assets/rd-delivery-door.jpg";
import shopperCallPhoto from "@/assets/rd-shopper-call.jpg";
import paymentPhoto from "@/assets/rd-payment.jpg";
import {
  buildSupportMessage,
  getReturnDeadlineSummary,
  preferredOutcomes,
  shoppingIssues,
} from "@/lib/resolvedesk-tools";

export const siteConfig = {
  brand: "My Shop Help",
  domain: "MyShopHelp.online",
  phoneLabel: "(844) 376-5742",
  phoneHref: "tel:+18443765742",
  legalName: "Click Check Studio LLC",
  addressLines: ["7500 Lester Rd #27-2", "Union City, GA 30291-2346", "United States"],
};
const addressInline = siteConfig.addressLines.join(", ");
const { phoneLabel, phoneHref } = siteConfig;

// Time the visitor first loaded the site, so the popup delay survives page changes.
const siteStart = typeof window === "undefined" ? 0 : Date.now();
const POPUP_DELAY_MS = 20_000;
const POPUP_KEY = "msh-call-popup-seen";

const links = [
  { href: "/#shopping-issues", label: "Problems" },
  { href: "/#coverage", label: "Where you shop" },
  { href: "/#free-tools", label: "Free tools" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faqs", label: "Questions" },
];

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      aria-label="My Shop Help home"
      to="/"
      className={`ms-brand ${footer ? "ms-brand-footer" : ""}`}
    >
      <img alt="My Shop Help" height={246} src={logo} width={1100} />
    </Link>
  );
}

function CallLink({
  label = "Call now",
  variant = "violet",
  large = false,
}: {
  label?: string;
  variant?: "violet" | "mint" | "ink";
  large?: boolean;
}) {
  return (
    <a className={`ms-btn ms-btn-${variant}${large ? " ms-btn-lg" : ""}`} href={phoneHref}>
      <Phone aria-hidden="true" /> {label}
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  return (
    <header className="ms-header">
      <div className="ms-container ms-header-inner">
        <Brand />
        <nav aria-label="Main navigation" className={`ms-nav ${menuOpen ? "ms-nav-open" : ""}`}>
          {links.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </nav>
        <div className="ms-header-actions">
          <a className="ms-header-phone" href={phoneHref}>
            {phoneLabel}
          </a>
          <CallLink label="Call now" />
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="ms-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function CallExtras() {
  const [showSticky, setShowSticky] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(POPUP_KEY) === "1") return;
    } catch {
      /* storage unavailable: still show once per page load */
    }
    const wait = Math.max(0, POPUP_DELAY_MS - (Date.now() - siteStart));
    const timer = window.setTimeout(() => {
      setPopupOpen(true);
      try {
        sessionStorage.setItem(POPUP_KEY, "1");
      } catch {
        /* ignore */
      }
    }, wait);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <a
        aria-label={`Call My Shop Help at ${phoneLabel}`}
        className="ms-sticky"
        data-show={showSticky}
        href={phoneHref}
        tabIndex={showSticky ? 0 : -1}
      >
        <span aria-hidden="true" className="ms-sticky-dot">
          <Phone />
        </span>
        <span>
          <small>Talk to a person</small>
          {phoneLabel}
        </span>
      </a>
      <Dialog open={popupOpen} onOpenChange={setPopupOpen}>
        <DialogContent className="ms-popup">
          <div className="ms-popup-body">
            <DialogTitle asChild>
              <h2>Still stuck with an order?</h2>
            </DialogTitle>
            <DialogDescription>
              Skip the help-page maze. Tell a real person what happened and leave with your next
              step.
            </DialogDescription>
            <a className="ms-popup-number" href={phoneHref}>
              {phoneLabel}
            </a>
            <div className="ms-popup-actions">
              <CallLink label="Call My Shop Help" variant="mint" large />
              <button onClick={() => setPopupOpen(false)} type="button">
                Not right now
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function SiteFooter() {
  const legalLinks = [
    { to: "/privacy-policy", label: "Privacy policy" },
    { to: "/terms-of-service", label: "Terms of service" },
    { to: "/disclaimer", label: "Disclaimer" },
    { to: "/contact", label: "Contact" },
  ] as const;

  return (
    <footer className="ms-footer">
      <div className="ms-container">
        <div className="ms-footer-top">
          <div className="ms-footer-brand-block">
            <Brand footer />
            <p>
              Independent phone guidance for online orders that don’t go to plan, whichever store or
              marketplace you used.
            </p>
            <a className="ms-footer-phone" href={phoneHref}>
              {phoneLabel}
            </a>
            <span className="ms-footer-domain">{siteConfig.domain}</span>
            <address className="ms-footer-address">
              <span>Managed by</span>
              <strong>{siteConfig.legalName}</strong>
              {siteConfig.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          </div>
          <div className="ms-footer-col">
            <h2>Explore</h2>
            {links.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="ms-footer-col">
            <h2>Good to know</h2>
            {legalLinks.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="ms-footer-disclosure">
          My Shop Help is an independent assistance and informational service. We are not a
          retailer, marketplace, payment processor, or delivery company, and we are not affiliated
          with or endorsed by any of them. We cannot issue refunds or guarantee replacements,
          deliveries, or outcomes.
        </div>
        <div className="ms-footer-bottom">
          <span>
            © 2026 {siteConfig.legalName} · My Shop Help · {siteConfig.domain}
          </span>
          <span>Independent. Informational. Here to help you prepare.</span>
        </div>
      </div>
      <CallExtras />
    </footer>
  );
}

function HeroSection() {
  return (
    <section className="ms-hero">
      <div className="ms-container ms-hero-grid">
        <div>
          <h1>Your order went sideways. Let’s talk it through.</h1>
          <p className="ms-hero-lede">
            Missing parcel, stalled refund, a charge you don’t recognise? Call My Shop Help and a
            real person will help you work out what to check, who to contact and what to say.
          </p>
          <div className="ms-hero-actions">
            <CallLink label={`Call ${phoneLabel}`} large />
            <a className="ms-link" href="#shopping-issues">
              Find your problem <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <p className="ms-hero-fine">
            <ShieldCheck aria-hidden="true" /> Independent service. Never share passwords, card
            numbers or codes.
          </p>
        </div>
        <div className="ms-hero-visual">
          <img
            alt="A smiling woman checking a parcel with her phone at her desk"
            fetchPriority="high"
            height={933}
            src={heroPhoto}
            width={1400}
            className="ms-hero-photo"
          />
          <div className="ms-slip-wrap" aria-hidden="true">
            <div className="ms-slip">
              <div className="ms-slip-title">
                <span>Order #48213</span>
                <span>Tracking</span>
              </div>
              <ol>
                <li>
                  <CircleCheck /> Order placed
                </li>
                <li>
                  <CircleCheck /> Shipped
                </li>
                <li>
                  <CircleCheck /> Out for delivery
                </li>
                <li className="ms-slip-bad">
                  <CircleX /> Delivered?
                </li>
                <span className="ms-stamp">Not at my door</span>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const problems = [
  {
    title: "Parcel never showed up",
    icon: PackageSearch,
    summary: "Tracking says delivered, or it hasn’t moved in days and nobody will tell you why.",
    steps: [
      "Decide whether to wait, or whether it’s time to act",
      "Work out if the carrier or the seller is your first call",
      "Draft the replacement or refund request",
    ],
  },
  {
    title: "Refund still pending",
    icon: HandCoins,
    summary: "You sent the item back, or the store agreed to refund, and the money hasn’t landed.",
    steps: [
      "Check what timeline is realistic for your payment method",
      "Gather proof of return and the agreement",
      "Know what to ask the store, then your card provider",
    ],
  },
  {
    title: "Charge that looks wrong",
    icon: CreditCard,
    summary: "Billed twice, the wrong amount, or a discount that vanished at checkout.",
    steps: [
      "Tell a duplicate from a temporary hold",
      "Line up your receipt against the statement",
      "Word a clear query to the store or your bank",
    ],
  },
  {
    title: "Can’t get into your account",
    icon: KeyRound,
    summary: "Reset emails never arrive, or the store has locked or suspended your login.",
    steps: [
      "Find the store’s official recovery route",
      "Spot the usual reasons a reset email goes missing",
      "Stay safe from fake “account support” scams",
    ],
  },
  {
    title: "Delivery went sideways",
    icon: Truck,
    summary: "Wrong address, a missed handover, or a courier delay that keeps slipping.",
    steps: [
      "Check whether it can still be rerouted",
      "Know when to escalate with the carrier",
      "Ask the seller for the right fix",
    ],
  },
  {
    title: "Arrived damaged or wrong",
    icon: PackageX,
    summary: "Cracked, missing parts, or simply not what you ordered.",
    steps: [
      "Photograph and document it properly",
      "Choose between replacement and refund",
      "Write the request so it’s hard to brush off",
    ],
  },
];

function ProblemFinder() {
  const [active, setActive] = useState(0);
  const current = problems[active] ?? problems[0]!;
  return (
    <section className="ms-section ms-find" id="shopping-issues">
      <div className="ms-container">
        <h2 className="ms-h2">What went wrong with your order?</h2>
        <p className="ms-lede">
          Pick the closest match to see how we’d help. If nothing fits, call anyway.
        </p>
        <div className="ms-find-grid">
          <div className="ms-tabs" role="tablist" aria-label="Shopping problems">
            {problems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  aria-controls="ms-problem-panel"
                  aria-selected={active === index}
                  className="ms-tab"
                  id={`ms-tab-${index}`}
                  key={item.title}
                  onClick={() => setActive(index)}
                  role="tab"
                  type="button"
                >
                  <Icon aria-hidden="true" /> {item.title}
                </button>
              );
            })}
          </div>
          <div
            aria-labelledby={`ms-tab-${active}`}
            className="ms-panel"
            id="ms-problem-panel"
            role="tabpanel"
          >
            <h3>{current.title}</h3>
            <p>{current.summary}</p>
            <div className="ms-panel-label">On the call we’ll help you</div>
            <ul>
              {current.steps.map((step) => (
                <li key={step}>
                  <Check aria-hidden="true" />
                  {step}
                </li>
              ))}
            </ul>
            <CallLink label={`Call ${phoneLabel}`} variant="mint" large />
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopBand() {
  return (
    <section className="ms-band" id="coverage">
      <div className="ms-container">
        <p className="ms-dim">Bought it from</p>
        <p>
          a big marketplace, a brand’s own site, a small shop with a checkout, a grocery app, a
          subscription box, or as a gift for someone else?
        </p>
        <small>
          We’re not tied to any one store, so the guidance fits wherever your order came from.
        </small>
      </div>
    </section>
  );
}

function PrepSection() {
  const items = [
    {
      icon: Receipt,
      title: "Your order confirmation",
      copy: "The order number, the date and the store you bought from.",
    },
    {
      icon: PackageSearch,
      title: "Tracking details",
      copy: "The carrier, the tracking number and the last status you saw.",
    },
    {
      icon: FileText,
      title: "Photos and messages",
      copy: "Pictures of the parcel or damage, plus any emails or chats so far.",
    },
  ];
  return (
    <section className="ms-section">
      <div className="ms-container ms-prep-grid">
        <div>
          <h2 className="ms-h2">Have these three things handy.</h2>
          <p className="ms-lede">
            You don’t need a perfect file. A few details help us work out whether to wait, chase the
            carrier, or go back to the seller.
          </p>
          <div className="ms-checklist">
            {items.map(({ icon: Icon, title, copy }) => (
              <div className="ms-check-row" key={title}>
                <Icon aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="ms-prep-cta">
            <CallLink label="Call when you’re ready" />
          </div>
        </div>
        <img
          alt="A customer signing for a parcel at the front door"
          className="ms-photo ms-photo-mint"
          height={788}
          loading="lazy"
          src={deliveryDoorPhoto}
          width={1400}
        />
      </div>
    </section>
  );
}

function DatePlanner() {
  const [orderDate, setOrderDate] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deadline, setDeadline] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
      .toISOString()
      .slice(0, 10);
    setCurrentDate(localDate);
  }, []);

  const summary = deadline && currentDate ? getReturnDeadlineSummary(deadline, currentDate) : null;
  const hasInvalidDates = Boolean(deadline && currentDate && !summary);
  const daysLabel = summary?.isToday
    ? "Your entered deadline is today."
    : summary?.isPassed
      ? `${Math.abs(summary.daysRemaining)} ${Math.abs(summary.daysRemaining) === 1 ? "day" : "days"} past your entered deadline.`
      : summary
        ? `${summary.daysRemaining} ${summary.daysRemaining === 1 ? "day" : "days"} remaining until your entered deadline.`
        : "Enter a return deadline and current date to see the day count.";

  return (
    <article className="ms-tool-panel">
      <div className="ms-tool-topline">
        <span className="ms-icon">
          <Clock3 aria-hidden="true" />
        </span>
        <div>
          <h3>Return &amp; refund date planner</h3>
          <p className="ms-tool-intro">Keep every date from your order in one place.</p>
        </div>
      </div>

      <div className="ms-form-grid">
        <label className="ms-field">
          <span>Order date</span>
          <input
            aria-label="Order date"
            max={deliveryDate || undefined}
            onChange={(event) => setOrderDate(event.target.value)}
            type="date"
            value={orderDate}
          />
        </label>
        <label className="ms-field">
          <span>Delivery date</span>
          <input
            aria-label="Delivery date"
            min={orderDate || undefined}
            onChange={(event) => setDeliveryDate(event.target.value)}
            type="date"
            value={deliveryDate}
          />
        </label>
        <label className="ms-field">
          <span>Return deadline</span>
          <input
            aria-label="Return deadline"
            onChange={(event) => setDeadline(event.target.value)}
            type="date"
            value={deadline}
          />
        </label>
        <label className="ms-field">
          <span>Current date</span>
          <input
            aria-label="Current date"
            onChange={(event) => setCurrentDate(event.target.value)}
            type="date"
            value={currentDate}
          />
        </label>
      </div>
      <div
        aria-live="polite"
        className={`ms-deadline-result ${summary?.isPassed ? "ms-deadline-past" : ""}`}
      >
        <span className="ms-result-label">Your date summary</span>
        <strong>{hasInvalidDates ? "Please enter valid calendar dates." : daysLabel}</strong>
        {orderDate && <span>Ordered {new Date(`${orderDate}T00:00:00`).toLocaleDateString()}</span>}
        {deliveryDate && (
          <span>Delivered {new Date(`${deliveryDate}T00:00:00`).toLocaleDateString()}</span>
        )}
        {deadline && (
          <span>Entered deadline {new Date(`${deadline}T00:00:00`).toLocaleDateString()}</span>
        )}
      </div>
      <p className="ms-disclaimer-small">
        This planner is an organizational tool only. Actual return and refund policies depend on the
        retailer and the terms of your purchase.
      </p>
    </article>
  );
}

function MessageBuilder() {
  const [issue, setIssue] = useState<(typeof shoppingIssues)[number]>(shoppingIssues[0]);
  const [description, setDescription] = useState("");
  const [orderReference, setOrderReference] = useState("");
  const [preferredOutcome, setPreferredOutcome] = useState<(typeof preferredOutcomes)[number]>(
    preferredOutcomes[0],
  );
  const [copied, setCopied] = useState(false);

  const message = buildSupportMessage(issue, description, orderReference, preferredOutcome);
  const reset = () => {
    setIssue(shoppingIssues[0]);
    setDescription("");
    setOrderReference("");
    setPreferredOutcome(preferredOutcomes[0]);
    setCopied(false);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="ms-tool-panel">
      <div className="ms-tool-topline">
        <span className="ms-icon">
          <MessageCircleMore aria-hidden="true" />
        </span>
        <div>
          <h3>Support message builder</h3>
          <p className="ms-tool-intro">Draft a polite note for the store or seller.</p>
        </div>
      </div>
      <div className="ms-message-form">
        <label className="ms-field">
          <span>What is the issue?</span>
          <select
            onChange={(event) => setIssue(event.target.value as (typeof shoppingIssues)[number])}
            value={issue}
          >
            {shoppingIssues.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label className="ms-field">
          <span>Briefly describe what happened</span>
          <textarea
            onChange={(event) => setDescription(event.target.value)}
            placeholder="A few details to make the message your own"
            rows={3}
            value={description}
          />
        </label>
        <label className="ms-field">
          <span>Order reference (optional)</span>
          <input
            onChange={(event) => setOrderReference(event.target.value)}
            placeholder="Your order reference"
            value={orderReference}
          />
        </label>
        <label className="ms-field">
          <span>Preferred outcome</span>
          <select
            onChange={(event) =>
              setPreferredOutcome(event.target.value as (typeof preferredOutcomes)[number])
            }
            value={preferredOutcome}
          >
            {preferredOutcomes.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="ms-field ms-generated-label">
        <span>Your draft message</span>
        <textarea
          aria-label="Generated support message"
          className="ms-generated-message"
          readOnly
          rows={8}
          value={message}
        />
      </label>
      <div className="ms-message-actions">
        <button className="ms-btn ms-btn-violet" onClick={() => void copyMessage()} type="button">
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? "Copied" : "Copy message"}
        </button>
        <button className="ms-btn ms-btn-ghost-dark" onClick={reset} type="button">
          <RotateCcw aria-hidden="true" /> Reset
        </button>
      </div>
      <p className="ms-disclaimer-small">
        Your text is created in your browser and is not stored by My Shop Help. Review it before
        sending.
      </p>
    </article>
  );
}

function ToolsSection() {
  return (
    <section className="ms-section ms-tools ms-on-dark" id="free-tools">
      <div className="ms-container">
        <h2 className="ms-h2">Get organised before you call.</h2>
        <p className="ms-lede">
          Two quick helpers that run in your browser. No signup, nothing saved.
        </p>
        <div className="ms-tools-grid">
          <div className="ms-receipt">
            <DatePlanner />
          </div>
          <div className="ms-receipt">
            <MessageBuilder />
          </div>
        </div>
      </div>
    </section>
  );
}

const processSteps = [
  {
    number: "1",
    title: "Describe it",
    copy: "Call and tell us which store, what you ordered and where it stalled. Take your time.",
  },
  {
    number: "2",
    title: "Decode it",
    copy: "We help you see what likely happened and which policies or deadlines may apply.",
  },
  {
    number: "3",
    title: "Decide what’s next",
    copy: "You hang up knowing who to contact, what to say and which details to attach.",
  },
];

function ProcessSection() {
  return (
    <section className="ms-section" id="how-it-works">
      <div className="ms-container">
        <h2 className="ms-h2">One call, three moves.</h2>
        <p className="ms-lede">Unhurried, human, and focused on what you can do next.</p>
        <div className="ms-steps-row">
          {processSteps.map((step) => (
            <article className="ms-step" key={step.number}>
              <span className="ms-step-num">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MoneySection() {
  const items = [
    {
      icon: HandCoins,
      title: "Waiting on a refund",
      copy: "Typical timelines, and what to ask the store or your card provider when it runs long.",
    },
    {
      icon: CreditCard,
      title: "Unexpected charges",
      copy: "Telling a duplicate from a temporary hold, and how to word your query.",
    },
    {
      icon: KeyRound,
      title: "Keeping it safe",
      copy: "We never need passwords, full card numbers or verification codes.",
    },
  ];
  return (
    <section className="ms-section ms-money">
      <div className="ms-container ms-split">
        <img
          alt="Hands holding a phone and a bank card in front of a laptop"
          className="ms-photo ms-photo-flip ms-photo-violet"
          height={933}
          loading="lazy"
          src={paymentPhoto}
          width={1400}
        />
        <div>
          <h2 className="ms-h2">Numbers not adding up?</h2>
          <p className="ms-lede">
            Billing slips are stressful. We’ll help you understand what you’re seeing and the
            clearest way to raise it.
          </p>
          <div className="ms-rows">
            {items.map(({ icon: Icon, title, copy }) => (
              <div className="ms-row" key={title}>
                <Icon aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: Headphones,
    title: "A person, not a script",
    copy: "Questions get answered in your words, not forced into a menu.",
  },
  {
    icon: Globe,
    title: "Store-agnostic advice",
    copy: "We’re not tied to one retailer, so the guidance fits any order.",
  },
  {
    icon: FileText,
    title: "Wording that works",
    copy: "Help phrasing requests and gathering proof so they’re hard to brush off.",
  },
  {
    icon: ShieldCheck,
    title: "Honest about limits",
    copy: "We say up front what we can’t do. No promises about outcomes.",
  },
];

function WhySection() {
  return (
    <section className="ms-section">
      <div className="ms-container ms-split">
        <div>
          <h2 className="ms-h2">A calmer way through the mess.</h2>
          <p className="ms-lede">
            Skip the help-page maze. You get someone who listens, asks the right questions and
            points you at the right door.
          </p>
          <div className="ms-why-grid">
            {benefits.map(({ icon: Icon, title, copy }) => (
              <div className="ms-why-item" key={title}>
                <h3>
                  <Icon aria-hidden="true" />
                  {title}
                </h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
        <img
          alt="A friendly support specialist wearing a headset"
          className="ms-photo ms-photo-mint"
          height={934}
          loading="lazy"
          src={supportAgentPhoto}
          width={1400}
        />
      </div>
    </section>
  );
}

function CallBanner() {
  return (
    <section className="ms-cta">
      <div className="ms-container">
        <p className="ms-cta-top">Done going in circles? Call us.</p>
        <a className="ms-cta-number" href={phoneHref}>
          {phoneLabel}
        </a>
        <div className="ms-cta-row">
          <CallLink label="Call now" variant="ink" large />
          <p className="ms-cta-note">
            Independent guidance. We can’t guarantee outcomes, but you’ll leave with a clear next
            step.
          </p>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  [
    "My parcel says delivered but I don’t have it. What should I do?",
    "First check around your property, with neighbours and any safe-place options. If it’s still missing, contact the carrier and the seller promptly. We can help you organise the details and decide what to ask for.",
  ],
  [
    "How long does an online refund take?",
    "It depends on the store and your payment method. Many refunds appear within several business days after the return is received, but timelines vary. We can help you work out what to expect and when to follow up.",
  ],
  [
    "How do I return something I bought online?",
    "Check the store’s return policy for the window and any label or packaging rules. We can walk you through the usual steps and help you write the request.",
  ],
  [
    "I was charged twice. Can you help?",
    "We can help you tell a duplicate charge from a temporary authorisation, and prepare what to say to the store or your card provider. The store or provider decides how the charge is handled.",
  ],
  [
    "I’m locked out of my store account. Can you help?",
    "We can point you to the store’s official recovery steps and help you prepare. We never access your accounts, and you should never share your password or verification codes with anyone.",
  ],
  [
    "Can My Shop Help issue my refund?",
    "No. Refunds are processed by the store or payment provider under their own policies. We help you understand the process and prepare your request, and we can’t guarantee any outcome.",
  ],
  [
    "Is My Shop Help affiliated with a store or marketplace?",
    "No. My Shop Help is an independent assistance and informational service. It is not affiliated with, endorsed by, or operated by any retailer, marketplace, or delivery company.",
  ],
  [
    "How do I get started?",
    "Call the number on this page and explain your concern, or try the free tools above to organise your dates and draft a message first.",
  ],
] as const;

function FaqSection() {
  return (
    <section className="ms-section" id="faqs">
      <div className="ms-container ms-faq-grid">
        <div>
          <h2 className="ms-h2">Things people ask first.</h2>
          <p className="ms-lede">Short answers before you dial.</p>
          <p style={{ marginTop: 24 }}>
            <a className="ms-link" href="/disclaimer">
              Read our full disclaimer <ArrowRight aria-hidden="true" />
            </a>
          </p>
        </div>
        <Accordion collapsible className="ms-faq-list" type="single">
          {faqs.map(([question, answer], index) => (
            <AccordionItem key={question} value={`faq-${index + 1}`}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemFinder />
        <ShopBand />
        <PrepSection />
        <ToolsSection />
        <ProcessSection />
        <MoneySection />
        <WhySection />
        <CallBanner />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}

const legalPages = {
  "privacy-policy": {
    eyebrow: "Your information",
    title: "Privacy policy",
    intro:
      "This policy describes how My Shop Help, operated by Click Check Studio LLC, handles information when you visit this website or contact us. It is written for the service as described here and should be reviewed against actual business practices before publication.",
    updated: "Last updated: December 2026",
    sections: [
      [
        "Information you choose to share",
        "You can use the date planner and message builder without creating an account. The message builder creates its draft in your browser; My Shop Help does not store the details you enter into the tools. If you contact us by phone or email, we may receive the information you decide to share in that conversation.",
      ],
      [
        "How information may be used",
        "Information you choose to send may be used to respond to your inquiry, provide the guidance you requested, and maintain the safety and operation of this website. Do not send shopping account passwords, payment card details, verification codes, or other sensitive credentials.",
      ],
      [
        "Website activity and cookies",
        "The website may receive basic technical information required to deliver a page, such as your browser type and the page requested. [Confirm whether the published website uses analytics, advertising, cookies, or similar tracking before launch, and update this section if it does.]",
      ],
      [
        "Sharing and retention",
        "My Shop Help does not sell personal information. Information may be handled by service providers necessary to operate communications and the website, subject to their applicable arrangements. [Add confirmed retention practices, service providers, and contact channels before publishing this policy.]",
      ],
      [
        "Your choices",
        "You may choose not to share personal information beyond what is needed to contact you. Privacy rights depend on where you live and on the business's actual practices; [add the applicable rights request process and response contact after confirming them].",
      ],
      [
        "Children and changes",
        "This service is intended for a general consumer audience and is not directed to children under 13. We may update this policy when our practices or legal requirements change. The effective date above should be updated whenever the policy is revised.",
      ],
      [
        "Contact about privacy",
        "My Shop Help is operated by Click Check Studio LLC, 7500 Lester Rd #27-2, Union City, GA 30291-2346, United States. For privacy questions, contact My Shop Help using the details on the Contact page. [Confirm the applicable privacy contact channel before this policy is published.]",
      ],
    ],
  },
  "terms-of-service": {
    eyebrow: "Before you use our service",
    title: "Terms of service",
    intro:
      "These terms describe the use of the My Shop Help website and its independent shopping-assistance service, operated by Click Check Studio LLC (“Click Check Studio,” “we,” or “us”) of Union City, Georgia, United States. They should be reviewed by a qualified professional for the laws that apply before being relied on.",
    updated: "Last updated: December 2026",
    sections: [
      [
        "What My Shop Help provides",
        "My Shop Help, operated by Click Check Studio LLC, offers independent shopping assistance, product information, comparison, and referral guidance. It helps consumers organize information and prepare questions about common online-shopping issues, and may suggest information to review and ways to prepare for contacting the retailer or service provider involved.",
      ],
      [
        "Third-party retailers and external websites",
        "Our pages may mention or link to third-party retailers, brands, and websites. Those businesses are independent of My Shop Help. Their products, prices, availability, checkout, payment, shipping, returns, and customer service are governed by their own terms and policies, and their websites may have separate privacy policies. We do not control or endorse external websites, and we are not responsible for their content or practices. Please review them before you rely on them or make a purchase.",
      ],
      [
        "Independent service and limits",
        "My Shop Help is not a retailer, marketplace, delivery company, payment provider, law firm, or official support team for another company. We do not access or control shopping accounts, shipping systems, or payment accounts. Only the relevant business can make decisions under its policies or process a refund, return, replacement, delivery update, or account change.",
      ],
      [
        "No outcome or professional-advice guarantee",
        "Information on this website is general and is not legal, financial, or professional advice. Individual policies, purchase terms, and consumer rights vary. We do not promise a particular result, response time, refund, replacement, delivery, or other outcome.",
      ],
      [
        "Your use of the tools",
        "The date planner is an organizational aid and relies on the dates you enter; it does not determine your retailer’s rules. The message builder creates a draft for you to review. You are responsible for checking its contents and choosing whether to send it.",
      ],
      [
        "Using this site",
        "Use the website lawfully and do not interfere with its operation, attempt to gain unauthorized access, or provide information you are not entitled to share. Do not submit passwords, full payment-card information, or verification codes.",
      ],
      [
        "Website content and availability",
        "We aim to keep the website useful, but information can be incomplete, change, or become out of date. The site and tools are offered as available and may be changed or unavailable from time to time.",
      ],
      [
        "Details to confirm",
        "[Add confirmed governing-law, dispute-resolution, and limitation-of-liability language after obtaining appropriate legal review. Do not treat this draft as a complete contract.]",
      ],
      [
        "Georgia Consumer Shopping Policy",
        [
          "This section applies to visitors and customers located in Georgia, United States, and supplements the rest of these terms. It describes how My Shop Help approaches shopping-related information. It does not replace or override any applicable Georgia or federal law, it does not waive any consumer right that the law protects, and not every provision applies to every situation or transaction.",
          "### A. Consumer protection",
          "We aim to provide clear and transparent shopping-related information, to avoid deceptive advertising and misleading product claims, and to describe product information and available offers accurately. We do not make unsupported guarantees.",
          "### B. Product information and pricing",
          "Product details shown by My Shop Help reflect information supplied by the relevant retailer. Where applicable, we aim to communicate prices, discounts, taxes, and additional charges accurately. Prices, discounts, availability, and promotions are set by third-party sellers and can change at any time, and we cannot guarantee they will remain unchanged. Please confirm the final price and total cost with the actual seller before you complete a purchase.",
          "### C. Orders and payments",
          "My Shop Help provides shopping assistance and information. We do not process orders or payments through this website. When you buy through an external retailer, that retailer is responsible for order processing and payment, and its terms apply to your purchase.",
          "### D. Shipping and delivery",
          "Shipping fees, delivery estimates, tracking, and fulfillment conditions are determined by the relevant seller. Please review the retailer’s shipping policy before you buy. We do not promise any specific delivery date.",
          "### E. Returns, refunds, and exchanges",
          "Return, exchange, cancellation, and refund procedures depend on the relevant retailer’s policies and on applicable law. For an order-specific return, exchange, or refund request, please contact the retailer responsible for that order. My Shop Help does not set a return window and does not guarantee any refund. Your applicable consumer rights are preserved.",
          "### F. Customer support",
          "My Shop Help provides general shopping guidance and assistance. You can reach our team using the details on the Contact page. For order-specific payment, shipping, or refund disputes, please contact the actual retailer, who has the order records and the authority to resolve them.",
          "### G. Applicable Georgia laws",
          "Consumer shopping practices in Georgia may be subject to the Georgia Fair Business Practices Act (O.C.G.A. §§ 10-1-390 et seq.), as well as other Georgia and federal laws that apply to a particular situation. Nothing in this policy limits the rights or remedies those laws may give you. This policy is general information and not legal advice.",
        ],
      ],
      [
        "Contact",
        "My Shop Help is operated by Click Check Studio LLC, 7500 Lester Rd #27-2, Union City, GA 30291-2346, United States. For questions about these terms, use the contact details on the Contact page.",
      ],
    ],
  },
  disclaimer: {
    eyebrow: "Clear about what we do",
    title: "Disclaimer",
    intro:
      "A straightforward description of the boundaries of My Shop Help’s independent shopping-assistance service, operated by Click Check Studio LLC.",
    updated: "Last updated: December 2026",
    sections: [
      [
        "Independent informational assistance",
        "My Shop Help is an independent shopping assistance, product information, comparison, and referral service. We are not an internet service provider, retailer, manufacturer, utility, government agency, marketplace, payment processor, delivery company, or official retailer support service.",
      ],
      [
        "Relationship with retailers and brands",
        "My Shop Help is not officially affiliated with or endorsed by any third-party retailer, brand, or manufacturer unless an actual relationship is clearly stated. Any retailer or brand names mentioned belong to their respective owners and are used only to describe the topic of the information.",
      ],
      [
        "Third-party information and services",
        "Product information, availability, specifications, pricing, discounts, shipping details, and promotions come from third parties and may change without notice. They may be incomplete or out of date. Please verify the final product details and purchase conditions with the actual retailer before you buy.",
      ],
      [
        "Purchases, payments, and returns",
        "Purchases made with a third-party retailer, including payments, shipping, returns, exchanges, and refunds, are governed by that retailer’s policies. My Shop Help does not control transactions processed directly by third-party retailers.",
      ],
      [
        "External websites",
        "Links to external websites are provided for convenience. Those websites may have their own privacy policies and terms, which we do not control and encourage you to read.",
      ],
      [
        "No access to external accounts",
        "We do not access, control, or act within your online-shopping accounts, retailer systems, payment accounts, or delivery-provider systems. Do not share your password, one-time codes, or sensitive payment information.",
      ],
      [
        "General information, not decisions",
        "Guidance is general information to help you organize your situation and prepare questions. The retailer, marketplace, payment provider, or delivery provider involved makes decisions under its own processes and terms. My Shop Help cannot issue or authorize refunds, returns, replacements, delivery changes, or account actions.",
      ],
      [
        "No guaranteed result",
        "Return eligibility, delivery outcomes, payment decisions, and refunds depend on the relevant business’s policies, purchase conditions, and applicable consumer protections. My Shop Help cannot guarantee a refund, replacement, delivery, response, or other outcome.",
      ],
      [
        "Date planner and message builder",
        "The date planner reflects only the dates you provide and does not establish a return window. Check the specific terms of purchase with the retailer. The message builder prepares wording for you to review; it does not send the message for you or verify that its information is correct.",
      ],
      [
        "No legal or financial advice",
        "The information on this website is not legal, financial, or professional advice. If you need advice about your rights or a financial matter, consult a qualified professional in your area.",
      ],
      [
        "Contact",
        "This disclaimer applies to My Shop Help, operated by Click Check Studio LLC, 7500 Lester Rd #27-2, Union City, GA 30291-2346, United States. For questions, visit our Contact page.",
      ],
    ],
  },
} as const;

type LegalPageName = keyof typeof legalPages;

export function LegalPage({ page }: { page: LegalPageName }) {
  const content = legalPages[page];
  return (
    <>
      <SiteHeader />
      <main className="ms-document">
        <div className="ms-container">
          <div className="ms-document-heading">
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
            <span className="ms-document-updated">{content.updated}</span>
          </div>
          <div className="ms-document-layout">
            <aside>
              <span>In this document</span>
              {content.sections.map(([title]) => (
                <a key={title} href={`#${toSlug(title)}`}>
                  {title}
                </a>
              ))}
            </aside>
            <div className="ms-document-body">
              {content.sections.map(([title, copy]) => (
                <section id={toSlug(title)} key={title}>
                  <h2>{title}</h2>
                  {(typeof copy === "string" ? [copy] : copy).map((para) =>
                    para.startsWith("### ") ? (
                      <h3 key={para}>{para.slice(4)}</h3>
                    ) : (
                      <p key={para}>{para}</p>
                    ),
                  )}
                </section>
              ))}
            </div>
          </div>
          <a className="ms-link ms-document-back" href="/">
            Back to My Shop Help <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function toSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="ms-document ms-contact-page">
        <div className="ms-container">
          <div className="ms-contact-hero">
            <div>
              <h1>Get in touch.</h1>
              <p>
                Tell us a little about the shopping concern you’re working through. We can help you
                identify useful information and prepare for your next conversation.
              </p>
            </div>
            <img
              alt="A shopper with bags talking on the phone"
              fetchPriority="high"
              height={788}
              src={shopperCallPhoto}
              width={1400}
            />
          </div>
          <div className="ms-contact-grid">
            <div className="ms-contact-way">
              <span className="ms-icon ms-icon-soft">
                <Headphones aria-hidden="true" />
              </span>
              <h2>Call My Shop Help</h2>
              <p>Explain what happened and what you are trying to understand.</p>
              <a href={phoneHref}>
                {phoneLabel} <ArrowRight aria-hidden="true" />
              </a>
            </div>
            <div className="ms-contact-way">
              <span className="ms-icon ms-icon-soft">
                <MessageCircleMore aria-hidden="true" />
              </span>
              <h2>Before you reach out</h2>
              <p>
                Keep your order details nearby if you wish, but never share passwords, verification
                codes, or full payment-card details.
              </p>
              <a href="/disclaimer">
                Read the service disclaimer <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <address className="ms-contact-business">
            <strong>{siteConfig.legalName}</strong>
            <span>{addressInline}</span>
          </address>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
