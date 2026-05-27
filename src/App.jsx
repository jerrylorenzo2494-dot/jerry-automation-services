import { useEffect, useMemo, useState } from 'react';
import {
  Bot,
  BrainCircuit,
  CalendarClock,
  Database,
  FileInput,
  Gauge,
  MailCheck,
  Network,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';

const N8N_WEBHOOK_URL = "https://jerrylorenzo.app.n8n.cloud/webhook/jerry-intake";

const services = [
  { title: 'Website Form Automation', icon: FileInput, text: 'Route form submissions into the right systems without manual copying.' },
  { title: 'Google Sheets Database Setup', icon: Database, text: 'Turn spreadsheets into clean, trackable operations dashboards.' },
  { title: 'Email Alert Automation', icon: MailCheck, text: 'Send fast, structured notifications when new leads or requests arrive.' },
  { title: 'Appointment Request Tracking', icon: CalendarClock, text: 'Capture requests, organize status, and reduce scheduling friction.' },
  { title: 'n8n Workflow Setup', icon: Workflow, text: 'Connect apps with practical workflows designed for daily business use.' },
  { title: 'AI Summary Automation', icon: BrainCircuit, text: 'Summarize leads, messages, and activity into useful business context.' },
  { title: 'CRM / Lead Tracking Setup', icon: Network, text: 'Keep sales opportunities visible from first contact to follow-up.' },
  { title: 'Small Business Website + Automation', icon: Rocket, text: 'Launch a professional site connected to the systems behind it.' },
];

const pipeline = [
  { title: 'Website Form', icon: FileInput, detail: 'Lead details enter from your site.' },
  { title: 'n8n Webhook', icon: Workflow, detail: 'The workflow receives and routes the data.' },
  { title: 'Google Sheets Database', icon: Database, detail: 'Each request is logged for tracking.' },
  { title: 'Email Alert', icon: MailCheck, detail: 'A clear notification is sent instantly.' },
  { title: 'Owner Follow-up', icon: Send, detail: 'You respond faster with the right context.' },
];

const initialDemo = {
  name: '',
  email: '',
  businessType: '',
  request: '',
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
  const [demoForm, setDemoForm] = useState(initialDemo);
  const [contactForm, setContactForm] = useState(initialContact);
  const [demoStatus, setDemoStatus] = useState({ type: 'idle', message: '' });
  const [contactStatus, setContactStatus] = useState({ type: 'idle', message: '' });
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const [isContactLoading, setIsContactLoading] = useState(false);

  useRevealOnScroll();

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const handleDemoChange = (event) => {
    const { name, value } = event.target;
    setDemoForm((form) => ({ ...form, [name]: value }));
  };

  const handleContactChange = (event) => {
    const { name, value } = event.target;
    setContactForm((form) => ({ ...form, [name]: value }));
  };

  const handleDemoSubmit = async (event) => {
    event.preventDefault();
    setIsDemoLoading(true);
    setDemoStatus({ type: 'loading', message: 'Transmitting request...' });

    try {
      await submitToWebhook({
        source: 'Jerry Automation Services Demo Form',
        ...demoForm,
        submittedAt: new Date().toISOString(),
      });
      setDemoStatus({ type: 'success', message: 'Demo request sent successfully.' });
      setDemoForm(initialDemo);
    } catch (error) {
      setDemoStatus({ type: 'error', message: 'Submission failed. Check the webhook URL and try again.' });
    } finally {
      setIsDemoLoading(false);
    }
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
          <span className="brand-mark">
            <Bot size={18} />
          </span>
          <span>Jerry Automation Services</span>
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
            <h1>Simple Business Automation for Busy Owners</h1>
            <p>
              I build workflows that connect your website forms, Google Sheets, email alerts,
              calendars, CRMs, and AI tools - so you can reduce manual work and respond faster
              to customers.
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
                <span>Automation Flow</span>
                <small>Live routing</small>
              </div>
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

        <section id="services" className="section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">Automation modules</span>
            <h2>Services built like reliable operating systems.</h2>
          </div>
          <div className="services-grid">
            {services.map(({ title, icon: Icon, text }, index) => (
              <article className="module-card" data-reveal style={{ '--delay': `${index * 60}ms` }} key={title}>
                <div className="card-icon">
                  <Icon size={23} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="demo" className="section section-grid demo-section">
          <div className="terminal-copy" data-reveal>
            <span className="eyebrow">Live workflow test</span>
            <h2>Try the Automation Demo</h2>
            <p>
              Submit a sample request and the workflow will send the payload to the configured n8n
              webhook without refreshing the page.
            </p>
          </div>
          <form className="terminal-form" onSubmit={handleDemoSubmit} data-reveal>
            <div className="scan-line" aria-hidden="true" />
            <label>
              Name
              <input name="name" value={demoForm.name} onChange={handleDemoChange} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={demoForm.email} onChange={handleDemoChange} required />
            </label>
            <label>
              Business Type
              <input name="businessType" value={demoForm.businessType} onChange={handleDemoChange} required />
            </label>
            <label>
              Automation Request
              <textarea name="request" value={demoForm.request} onChange={handleDemoChange} rows="4" required />
            </label>
            <button className="button button-primary" type="submit" disabled={isDemoLoading}>
              <Sparkles size={18} />
              {isDemoLoading ? 'Sending...' : 'Run Demo'}
            </button>
            {demoStatus.message && <p className={`form-status ${demoStatus.type}`}>{demoStatus.message}</p>}
          </form>
        </section>

        <section id="process" className="section pipeline-section">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">How it works</span>
            <h2>An automation pipeline from request to follow-up.</h2>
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

        <section id="contact" className="section section-grid contact-section">
          <div className="terminal-copy" data-reveal>
            <span className="eyebrow">Client intake console</span>
            <h2>Tell me what you want to automate.</h2>
            <p>
              Share the workflow, tools, and bottleneck. I will use that context to map a practical
              automation build for your business.
            </p>
            <div className="trust-row">
              <ShieldCheck size={20} />
              <span>Clean, practical systems for business owners and Upwork clients.</span>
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

      <footer>
        <span>Jerry Automation Services</span>
        <span>{currentYear}</span>
      </footer>
    </div>
  );
}

export default App;
