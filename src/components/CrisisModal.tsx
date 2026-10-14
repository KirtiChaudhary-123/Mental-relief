import React from 'react';
import { X, PhoneCall, MessageSquare, Globe, Heart, ShieldAlert } from 'lucide-react';

interface CrisisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CrisisResource {
  country: string;
  name: string;
  contact: string;
  details: string;
  type: 'call' | 'text' | 'web';
  link?: string;
}

const CRISIS_RESOURCES: CrisisResource[] = [
  {
    country: 'United States & Canada',
    name: '988 Suicide & Crisis Lifeline',
    contact: 'Call or Text 988',
    details: 'Free, confidential support 24/7/365. Available in English & Spanish, with interpretation in 240+ languages.',
    type: 'call',
    link: 'tel:988'
  },
  {
    country: 'United States & Canada',
    name: 'Crisis Text Line',
    contact: 'Text HOME to 741741',
    details: 'Connect with a volunteer crisis counselor 24/7 via text message.',
    type: 'text',
    link: 'sms:741741?body=HOME'
  },
  {
    country: 'United States',
    name: 'The Trevor Project (LGBTQ+ Youth)',
    contact: 'Call 1-866-488-7386 or Text START to 678-678',
    details: '24/7 confidential suicide prevention and crisis intervention for LGBTQ young people.',
    type: 'call',
    link: 'tel:18664887386'
  },
  {
    country: 'United Kingdom',
    name: 'Samaritans & NHS 111',
    contact: 'Call 116 123 (Samaritans) or 111 (NHS)',
    details: 'Free around-the-clock listening service for anyone struggling to cope.',
    type: 'call',
    link: 'tel:116123'
  },
  {
    country: 'United Kingdom',
    name: 'Shout Crisis Text Line',
    contact: 'Text SHOUT to 85258',
    details: 'Free 24/7 text support service in the UK.',
    type: 'text',
    link: 'sms:85258?body=SHOUT'
  },
  {
    country: 'Australia',
    name: 'Lifeline Australia',
    contact: 'Call 13 11 14',
    details: '24/7 crisis support and suicide prevention services across Australia.',
    type: 'call',
    link: 'tel:131114'
  },
  {
    country: 'India',
    name: 'Tele-MANAS & Vandrevala Foundation',
    contact: 'Call 14416 (Toll-free) or +91 9999 666 555',
    details: 'National tele-mental health programme 24/7 multi-lingual counseling support.',
    type: 'call',
    link: 'tel:14416'
  },
  {
    country: 'Worldwide & Other Countries',
    name: 'Befrienders Worldwide & IASP',
    contact: 'Find your local crisis hotline directory',
    details: 'International directory of volunteer emotional support centres across 32 countries.',
    type: 'web',
    link: 'https://www.befrienders.org/'
  }
];

export const CrisisModal: React.FC<CrisisModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-600 via-rose-700 to-amber-700 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-sm">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                Immediate Crisis & Support Resources
              </h2>
              <p className="text-xs text-rose-100 mt-0.5">
                You are not alone. Compassionate humans are ready to listen right now.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-3">
            <Heart className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              If you or someone you know is in immediate physical danger, experiencing suicidal thoughts, or undergoing acute psychiatric distress, please connect with a live crisis counselor or your local emergency services (like 911/999/112). These hotlines are 100% free, confidential, and judgment-free.
            </p>
          </div>

          <div className="space-y-3">
            {CRISIS_RESOURCES.map((r, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    {r.country}
                  </span>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">
                    {r.name}
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400">
                    {r.details}
                  </p>
                </div>

                {r.link ? (
                  <a
                    href={r.link}
                    target={r.type === 'web' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="shrink-0 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm text-xs"
                  >
                    {r.type === 'call' && <PhoneCall className="w-3.5 h-3.5" />}
                    {r.type === 'text' && <MessageSquare className="w-3.5 h-3.5" />}
                    {r.type === 'web' && <Globe className="w-3.5 h-3.5" />}
                    <span>{r.contact}</span>
                  </a>
                ) : (
                  <span className="font-bold text-rose-700 dark:text-rose-400">
                    {r.contact}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 dark:bg-slate-950 p-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs hover:bg-slate-300 transition"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
