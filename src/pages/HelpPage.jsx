import { useState } from 'react';
import { ChevronDown, Mail, MessageCircleQuestion } from 'lucide-react';

const faqs = [
  ['How do I add a task?', 'Use the purple “Add Task” button in the top bar or Dashboard. Complete the form and select Add Task.'],
  ['Where is my data stored?', 'This internship version stores tasks, projects and preferences in your browser localStorage.'],
  ['Can I edit or delete tasks?', 'Yes. Use the pencil and trash icons available on every task row.'],
  ['Is the dashboard responsive?', 'Yes. The layout adapts for desktop, tablet and mobile screens.'],
];

export default function HelpPage() {
  const [open, setOpen] = useState(0);
  return (
    <div className="single-column-page help-page">
      <div className="page-heading"><div><span className="eyebrow">Support center</span><h1>Help & Support</h1><p>Quick answers for using and submitting the project.</p></div></div>
      <div className="help-grid">
        <section className="panel faq-panel"><h2>Frequently Asked Questions</h2>{faqs.map(([question, answer], index) => <button className={`faq-item ${open === index ? 'open' : ''}`} key={question} onClick={() => setOpen(open === index ? -1 : index)}><span><strong>{question}</strong>{open === index ? <p>{answer}</p> : null}</span><ChevronDown size={19} /></button>)}</section>
        <aside className="panel contact-card"><div className="contact-icon"><MessageCircleQuestion size={28} /></div><h2>Still need help?</h2><p>Share your issue with the internship reviewer or project mentor.</p><button className="primary-button"><Mail size={18} /> Contact Support</button></aside>
      </div>
    </div>
  );
}
