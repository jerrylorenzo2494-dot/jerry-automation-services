import { useEffect, useMemo, useState } from 'react';
import {
  BrainCircuit,
  CalendarClock,
  Database,
  FileInput,
  Gauge,
  MailCheck,
  MessageCircle,
  Network,
  Rocket,
  Send,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import jerryLogo from './assets/jerry-logo.png';

const N8N_WEBHOOK_URL = "https://jerrylorenzo.app.n8n.cloud/webhook/jerry-intake";

const problemSolutions = [
  { title: 'Manual Admin Work', icon: Workflow, text: 'Repetitive copying, updating, and checking slows down daily operations.' },
  { title: 'Our Solution: Workflow Automation', icon: Network, text: 'Connect forms, sheets, alerts, and tools so routine tasks run automatically.' },
  { title: 'Missed Requests', icon: FileInput, text: 'Customer inquiries, bookings, and internal requests can get buried across channels.' },
  { title: 'Our Solution: Organized Intake', icon: MessageCircle, text: 'Route requests into one tracker, CRM, or dashboard for easier follow-up.' },
  { title: 'Messy Spreadsheets', icon: Database, text: 'Important business data is scattered, outdated, or hard to track.' },
  { title: 'Our Solution: Clean Trackers', icon: BrainCircuit, text: 'Build simple dashboards and status trackers for leads, appointments, orders, or tasks.' },
  { title: 'Slow Follow-Up', icon: CalendarClock, text: 'Owners and teams forget who needs a reply, update, or reminder.' },
  { title: 'Our Solution: Alerts & Reports', icon: Rocket, text: 'Send instant alerts, follow-up reminders, and daily summaries through the preferred channel.' },
];

const offers = [
  {
    title: 'Business Workflow Automation',
    icon: Workflow,
    description:
      'Connect everyday forms, spreadsheets, alerts, and tools so repetitive business tasks run with less manual effort.',
  },
  {
    title: 'Lead Capture & Follow-Up System',
    icon: FileInput,
    description:
      'Capture website inquiries, organize them in a tracker, alert the owner instantly, and make follow-up easier.',
  },
  {
    title: 'Spreadsheet / Tracker Automation',
    icon: Database,
    description:
      'Clean up spreadsheets, connect intake sources, and automate updates for leads, tasks, orders, or reports.',
  },
  {
    title: 'Appointment & Request Tracking',
    icon: CalendarClock,
    description: 'Capture booking requests, organize status, and reduce scheduling friction across channels.',
  },
  {
    title: 'Owner Alert System',
    icon: MessageCircle,
    description:
      'Notify the owner through Telegram, email, SMS, or the preferred channel when important requests arrive.',
  },
  {
    title: 'Daily Summary Reports',
    icon: MailCheck,
    description: 'Send a daily summary of new requests, pending follow-ups, lead statuses, or key business activity.',
  },
  {
    title: 'Simple CRM Setup',
    icon: Database,
    description: 'Set up a clean tracker for leads, status, notes, follow-up dates, and next actions.',
  },
  {
    title: 'AI Workflow Add-ons if budget allows',
    icon: BrainCircuit,
    description:
      'Add AI summaries, routing, or content assistance when it fits the workflow, budget, and business goal.',
  },
];
const pipeline = [
  {
    title: 'Customer Request',
    icon: FileInput,
    detail: 'Website form, booking form, message, call, or manual intake.',
  },
  {
    title: 'Automation Router',
    icon: Workflow,
    detail: 'Routes the request using n8n, Zapier, Make, Apps Script, or the best tool for the setup.',
  },
  {
    title: 'Lead Tracker / CRM',
    icon: Database,
    detail: 'Saves the details into Google Sheets, Airtable, HubSpot, or another tracker.',
  },
  {
    title: 'Instant Alert',
    icon: MessageCircle,
    detail: 'Notifies the owner by Telegram, email, SMS, or the preferred channel.',
  },
  {
    title: 'Follow-up System',
    icon: CalendarClock,
    detail: 'Tracks status, reminders, daily summaries, and next actions.',
  },
];

const revenueOutcomes = [
  'More leads answered',
  'Faster response time',
  'Less missed follow-up',
  'More booked appointments',
  'More closed sales',
  'Less time wasted on manual admin work',
];

const toolStack = [
  'n8n',
  'Zapier',
  'Make',
  'Google Sheets',
  'Airtable',
  'HubSpot',
  'GoHighLevel',
  'Google Apps Script',
  'Telegram',
  'Email',
  'SMS',
  'AI APIs',
];

const botSteps = [
  {
    key: 'businessType',
    question: 'What type of business do you run?',
    type: 'input',
    placeholder: 'Example: salon, contractor, cleaning company',
  },
  {
    key: 'automationGoal',
    question: 'What do you want to improve?',
    type: 'quick',
    options: [
      'Capture more leads',
      'Respond faster',
      'Track follow-ups',
      'Appointment requests',
      'Daily reports',
      'Not sure yet',
    ],
  },
  {
    key: 'inquirySources',
    question: 'Where do your customer inquiries usually come from?',
    type: 'quick',
    options: [
      'Website form',
      'Facebook / Instagram',
      'Phone calls / texts',
      'Email',
      'Walk-ins',
      'Multiple sources',
    ],
  },
  {
    key: 'preferredTools',
    question: 'What tool or tracker do you prefer?',
    type: 'quick',
    options: ['Google Sheets', 'CRM', 'Email alerts', 'SMS / text alerts', 'Telegram', 'Not sure'],
  },
  {
    key: 'budget',
    question: 'What budget range are you considering?',
    type: 'quick',
    options: ['$100 - $300', '$300 - $750', '$750 - $1,500', '$1,500+'],
  },
  {
    key: 'name',
    question: 'What is your name?',
    type: 'input',
    placeholder: 'Your name',
  },
  {
    key: 'email',
    question: 'What is your email?',
    type: 'input',
    inputType: 'email',
    placeholder: 'you@example.com',
  },
  {
    key: 'phone',
    question: 'What is your phone number?',
    type: 'input',
    inputType: 'tel',
    placeholder: '(555) 123-4567',
  },
];

const botLabels = {
  businessType: 'Business Type',
  automationGoal: 'Goal',
  inquirySources: 'Inquiry Sources',
  preferredTools: 'Preferred Tools',
  budget: 'Budget',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
};

const initialBotAnswers = {
  businessType: '',
  automationGoal: '',
  inquirySources: '',
  preferredTools: '',
  budget: '',
  name: '',
  email: '',
  phone: '',
};

const initialContact = {
  name: '',
  phone: '',
  email: '',
  businessType: '',
  automationGoal: '',
  budget: '',
  message: '',
};

function useRevealOnScroll() {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
}

async function submitToWebhook(payload) {
  if (N8N_WEBHOOK_URL === "PASTE_N8N_PRODUCTION_WEBHOOK_URL_HERE") {
    console.error(
      'n8n webhook URL is still using the placeholder. Paste your production webhook URL into N8N_WEBHOOK_URL before testing form submissions.',
      payload
    );
    throw new Error('Missing n8n production webhook URL');
  }

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Webhook submission failed');
  }

  return response;
}

function App() {
  const [contactForm, setContactForm] = useState(initialContact);
  const [contactStatus, setContactStatus] = useState({ type: 'idle', message: '' });
  const [isContactLoading, setIsContactLoading] = useState(false);
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [botStep, setBotStep] = useState(0);
  const [botAnswers, setBotAnswers] = useState(initialBotAnswers);
  const [botInput, setBotInput] = useState('');
  const [botStatus, setBotStatus] = useState({ type: 'idle', message: '' });

  useRevealOnScroll();

  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const currentBotStep = botSteps[botStep];
  const isBotComplete = botStep >= botSteps.length;

  const handleContactChange = (event) => {
    const { name, value } = event.target;
    setContactForm((form) => ({ ...form, [name]: value }));
  };

  const resetBot = () => {
    setBotStep(0);
    setBotAnswers(initialBotAnswers);
    setBotInput('');
    setBotStatus({ type: 'idle', message: '' });
  };

  const submitBotLead = async (answers) => {
    const message = [
      `Business Type: ${answers.businessType}`,
      `Goal: ${answers.automationGoal}`,
      `Inquiry Sources: ${answers.inquirySources}`,
      `Preferred Tools: ${answers.preferredTools}`,
      `Budget: ${answers.budget}`,
    ].join('\n');

    setBotStatus({ type: 'loading', message: 'Sending your answers to Jerry...' });

    try {
      await submitToWebhook({
        source: 'Lucas Bot Lead Intake',
        name: answers.name,
        email: answers.email,
        phone: answers.phone,
        businessType: answers.businessType,
        automationGoal: answers.automationGoal,
        budget: answers.budget,
        message,
        submittedAt: new Date().toISOString(),
      });
      setBotStatus({ type: 'success', message: 'Thanks. I sent this to Jerry for review.' });
    } catch (error) {
      setBotStatus({ type: 'error', message: 'I could not send this yet. Please use the contact form below.' });
    }
  };

  const saveBotAnswer = (value) => {
    if (!currentBotStep || botStatus.type === 'loading') {
      return;
    }

    const cleanValue = value.trim();
    if (!cleanValue) {
      return;
    }

    const nextAnswers = { ...botAnswers, [currentBotStep.key]: cleanValue };
    const nextStep = botStep + 1;
    setBotAnswers(nextAnswers);
    setBotStep(nextStep);
    setBotInput('');

    if (nextStep >= botSteps.length) {
      submitBotLead(nextAnswers);
    }
  };

  const handleBotInputSubmit = (event) => {
    event.preventDefault();
    saveBotAnswer(botInput);
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setIsContactLoading(true);
    setContactStatus({ type: 'loading', message: 'Sending intake details...' });

    try {
      await submitToWebhook({
        source: 'Jerry Automation Services Contact Form',
        ...contactForm,
        submittedAt: new Date().toISOString(),
      });
      setContactStatus({ type: 'success', message: 'Your message was sent successfully.' });
      setContactForm(initialContact);
    } catch (error) {
      setContactStatus({ type: 'error', message: 'Submission failed. Check the webhook URL and try again.' });
    } finally {
      setIsContactLoading(false);
    }
  };

  return (
    <div className="site-shell">
      <div className="background-system" aria-hidden="true">
        <span className="radial radial-one" />
        <span className="radial radial-two" />
        <span className="circuit circuit-one" />
        <span className="circuit circuit-two" />
      </div>

      <header className="navbar">
        <a className="brand" href="#top" aria-label="Jerry Automation Services home">
          <img src={jerryLogo} alt="Jerry Automation Services" />
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#demo">Demo</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-grid">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow">
              <span className="pulse-dot" />
              Automation command center
            </div>
            <h1>Turn Manual Business Tasks Into Automated Workflows</h1>
            <p>
              I build practical workflow systems that connect your forms, spreadsheets, alerts,
              reports, CRMs, and follow-ups - using the right tools for your budget and operations.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                <Send size={18} />
                Start a Project
              </a>
              <a className="button button-secondary" href="#demo">
                <Gauge size={18} />
                Try Demo
              </a>
            </div>
          </div>

          <div className="automation-dashboard-wrap" data-reveal>
            <div className="automation-dashboard" aria-label="Automation Flow dashboard">
              <div className="dashboard-topbar">
                <span className="status-light" />
                <span>Flexible Automation Flow</span>
                <small>Live routing</small>
              </div>
              <p className="dashboard-note">
                Tool stack depends on the client’s workflow, budget, and goals.
              </p>
              <div className="dashboard-flow">
                {pipeline.map(({ title, icon: Icon, detail }, index) => (
                  <div className="flow-step" style={{ '--delay': `${index * 140}ms` }} key={title}>
                    <div className="flow-icon">
                      <Icon size={21} />
                    </div>
                    <div>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{title}</strong>
                      <p>{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="dashboard-footer">
                <span>Data path verified</span>
                <span>Response ready</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section tool-stack-section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">Automation tool stack</span>
            <h2>Built with the right tools for each workflow.</h2>
            <p>
              I choose the automation stack based on the client’s workflow, budget, and goals -
              from simple free tools to more advanced automation platforms.
            </p>
          </div>
          <div className="tool-badges" data-reveal>
            {toolStack.map((tool) => (
              <span className="tool-badge" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </section>

        <section id="services" className="section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">Common business problems</span>
            <h2>Common business workflow problems - and how I solve them.</h2>
          </div>
          <div className="services-grid">
            {problemSolutions.map(({ title, icon: Icon, text }, index) => (
              <article className="module-card problem-card" data-reveal style={{ '--delay': `${index * 60}ms` }} key={title}>
                <div className="card-icon">
                  <Icon size={23} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="demo" className="section video-section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">Workflow preview</span>
            <h2>Watch the Automation in Action</h2>
            <p>
              See how a website inquiry is captured, routed through automation, saved into a lead
              tracker, and sent as an instant owner alert.
            </p>
          </div>
          <div className="video-shell" data-reveal>
            <div className="video-frame">
              <iframe
                src="https://www.youtube.com/embed/PASTE_VIDEO_ID_HERE"
                title="Automation workflow video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="video-points">
              <div>Website form submission</div>
              <div>Lead saved into tracker</div>
              <div>Instant owner alert</div>
              <div>Daily lead summary report</div>
            </div>
          </div>
        </section>

        <section id="process" className="section pipeline-section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">How it works</span>
            <h2>An automation pipeline from lead capture to daily summary.</h2>
          </div>
          <div className="pipeline" data-reveal>
            <div className="pipeline-line" aria-hidden="true" />
            {pipeline.map(({ title, icon: Icon }, index) => (
              <div className="pipeline-node" style={{ '--delay': `${index * 120}ms` }} key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <Icon size={22} />
                <strong>{title}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="section working-demos-section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">Service offers</span>
            <h2>Automation systems built around better lead handling.</h2>
          </div>
          <div className="working-demos-grid">
            {offers.map(({ title, icon: Icon, description }, index) => (
              <article className="working-demo-card offer-card" data-reveal style={{ '--delay': `${index * 80}ms` }} key={title}>
                <div className="card-icon">
                  <Icon size={23} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="tools-note" data-reveal>
            Start simple with free or low-cost tools. Upgrade later when the workflow needs more
            power.
          </div>
        </section>

        <section className="section capabilities-section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">Business outcomes</span>
            <h2>How This Helps a Business Make More Money</h2>
            <p>
              A business does not always need more tools. Sometimes it needs a simple system that
              makes sure every inquiry is captured, tracked, and followed up before the customer
              goes somewhere else.
            </p>
          </div>
          <div className="capabilities-grid" data-reveal>
            {revenueOutcomes.map((capability) => (
              <div className="capability-chip" key={capability}>
                <span className="status-light" />
                {capability}
              </div>
            ))}
            <div className="capabilities-highlight">
              The goal is simple: better workflow handling so requests, updates, reports, and
              follow-ups are captured before important work slips through the cracks.
            </div>
          </div>
        </section>
        <section id="contact" className="section section-grid contact-section">
          <div className="terminal-copy" data-reveal>
            <span className="eyebrow">Client intake console</span>
            <h2>Tell me what you want to automate.</h2>
            <p>
              Share where business work is getting missed, delayed, repeated, or hard to track. I
              will map a simple system that fits your workflow, budget, and goals.
            </p>
            <div className="trust-row">
              <ShieldCheck size={20} />
              <span>The final system is simple to use. You do not need to understand the tools behind it.</span>
            </div>
          </div>

          <form className="terminal-form contact-form" onSubmit={handleContactSubmit} data-reveal>
            <div className="scan-line" aria-hidden="true" />
            <div className="form-row">
              <label>
                Name
                <input name="name" value={contactForm.name} onChange={handleContactChange} required />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" value={contactForm.phone} onChange={handleContactChange} required />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email
                <input type="email" name="email" value={contactForm.email} onChange={handleContactChange} required />
              </label>
              <label>
                Business Type
                <input name="businessType" value={contactForm.businessType} onChange={handleContactChange} required />
              </label>
            </div>
            <label>
              What do you want to automate?
              <input name="automationGoal" value={contactForm.automationGoal} onChange={handleContactChange} required />
            </label>
            <label>
              Budget
              <select name="budget" value={contactForm.budget} onChange={handleContactChange} required>
                <option value="">Select budget range</option>
                <option value="$100 - $300">$100 - $300</option>
                <option value="$300 - $750">$300 - $750</option>
                <option value="$750 - $1,500">$750 - $1,500</option>
                <option value="$1,500+">$1,500+</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" value={contactForm.message} onChange={handleContactChange} rows="5" required />
            </label>
            <button className="button button-primary" type="submit" disabled={isContactLoading}>
              <Send size={18} />
              {isContactLoading ? 'Sending...' : 'Send Intake'}
            </button>
            {contactStatus.message && <p className={`form-status ${contactStatus.type}`}>{contactStatus.message}</p>}
          </form>
        </section>
      </main>

      <div className={`lucas-widget ${isBotOpen ? 'is-open' : ''}`}>
        {isBotOpen && (
          <section className="lucas-panel" aria-label="Lucas Bot lead intake">
            <div className="lucas-header">
              <div>
                <span>Lucas Bot</span>
                <small>Guided lead intake</small>
              </div>
              <button type="button" onClick={() => setIsBotOpen(false)} aria-label="Close Lucas Bot">
                x
              </button>
            </div>

            <div className="lucas-body">
              <div className="bot-message">
                Hi, I'm Lucas Bot. I can help you figure out what automation system your business
                might need.
              </div>

              {botSteps.slice(0, botStep).map((step) => (
                <div className="bot-answer" key={step.key}>
                  <span>{botLabels[step.key]}</span>
                  {botAnswers[step.key]}
                </div>
              ))}

              {!isBotComplete && currentBotStep && (
                <div className="bot-step">
                  <div className="bot-message">{currentBotStep.question}</div>
                  {currentBotStep.type === 'quick' ? (
                    <div className="bot-options">
                      {currentBotStep.options.map((option) => (
                        <button type="button" onClick={() => saveBotAnswer(option)} key={option}>
                          {option}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <form className="bot-input-row" onSubmit={handleBotInputSubmit}>
                      <input
                        type={currentBotStep.inputType || 'text'}
                        value={botInput}
                        onChange={(event) => setBotInput(event.target.value)}
                        placeholder={currentBotStep.placeholder}
                        required
                      />
                      <button type="submit">
                        <Send size={16} />
                      </button>
                    </form>
                  )}
                </div>
              )}

              {isBotComplete && (
                <div className="bot-message">
                  Thanks. I'll send this to Jerry so he can review your automation request.
                </div>
              )}

              {botStatus.message && <div className={`bot-status ${botStatus.type}`}>{botStatus.message}</div>}
            </div>

            <div className="lucas-footer">
              <button type="button" onClick={resetBot}>
                Restart
              </button>
              <a href="#contact" onClick={() => setIsBotOpen(false)}>
                Contact form
              </a>
            </div>
          </section>
        )}

        <button className="lucas-launcher" type="button" onClick={() => setIsBotOpen((open) => !open)}>
          <MessageCircle size={19} />
          <span>Chat with Lucas Bot</span>
        </button>
      </div>

      <footer>
        <span>Jerry Automation Services</span>
        <span>{currentYear}</span>
      </footer>
    </div>
  );
}

export default App;
