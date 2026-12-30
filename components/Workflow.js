'use client';
import { useState } from 'react';
const FLOWS = {
  'Law firms': ['Enquiry arrives from your website', 'Instant reply asks for matter type', 'Consultation booked into your calendar', 'Reminder sent the day before', 'Intake details filed in your CRM'],
  'Clinics': ['Patient requests an appointment', 'Available slots offered automatically', 'Confirmation and instructions sent', 'Reminder reduces the chance of a no-show', 'Follow-up message after the visit'],
  'Real estate': ['Buyer asks about a listing', 'Budget and area captured', 'Viewing scheduled with an agent', 'Follow-up sequence starts', 'Pipeline report updates itself'],
  'Agencies': ['Lead fills in your brief form', 'Lead is scored and assigned', 'Discovery call booked', 'Proposal reminder triggered', 'Weekly client report compiled'],
  'Local businesses': ['Customer asks a common question', 'Accurate answer sent right away', 'Booking captured', 'Sheet and calendar stay in sync', 'Owner gets a daily summary'],
};
export default function Workflow() {
  const [tab, setTab] = useState('Law firms');
  return (
    <section className="wrap reveal" id="workflow">
      <p className="eyebrow">Built around your niche</p>
      <h2>Pick your business. Watch the work flow.</h2>
      <div className="chips" role="group" aria-label="Business type">
        {Object.keys(FLOWS).map((k) => <button key={k} aria-pressed={k === tab} onClick={() => setTab(k)}>{k}</button>)}
      </div>
      <ol className="flow" key={tab}>{FLOWS[tab].map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}</ol>
      <p className="note">Example workflow. Yours is designed around your own process.</p>
    </section>
  );
}
