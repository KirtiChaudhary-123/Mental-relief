import React, { useState } from 'react';
import { MessageSquare, X, Maximize2, RotateCw, ExternalLink } from 'lucide-react';
import { BOTPRESS_CHATBOT_URL } from './ChatOption';

interface FloatingChatWidgetProps {
  currentTab: string;
  onNavigateToChat: () => void;
}

export const FloatingChatWidget: React.FC<FloatingChatWidgetProps> = ({ currentTab, onNavigateToChat }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  // If already on the dedicated chat tab, no need to show the floating drawer button
  if (currentTab === 'chat') {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Floating Popup Window */}
      {isOpen && (
        <div className="mb-3 w-[92vw] sm:w-[400px] h-[550px] max-h-[82vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-700 to-emerald-700 text-white px-4 py-3 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-pulse" />
              <span className="font-medium text-sm">Aura SafeSpace Chat</span>
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIframeKey(k => k + 1)}
                title="Restart chat"
                className="p-1.5 hover:bg-white/20 rounded-md text-white transition text-xs"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onNavigateToChat();
                }}
                title="Open full page chat"
                className="p-1.5 hover:bg-white/20 rounded-md text-white transition text-xs"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <a
                href={BOTPRESS_CHATBOT_URL}
                target="_blank"
                rel="noreferrer"
                title="Pop out"
                className="p-1.5 hover:bg-white/20 rounded-md text-white transition text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-md text-white transition text-xs ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Iframe */}
          <div className="flex-1 w-full bg-slate-50 dark:bg-slate-950">
            <iframe
              key={iframeKey}
              src={BOTPRESS_CHATBOT_URL}
              title="Mental Relief Quick Chat"
              className="w-full h-full border-0"
              allow="microphone; camera; clipboard-write;"
            />
          </div>
        </div>
      )}

      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        aria-label="Open Mindful Chatbot"
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 rounded-full border-2 border-teal-700 animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-teal-700" />
        </div>
        <span className="text-sm font-semibold tracking-wide">
          {isOpen ? 'Close Chat' : 'Aura Chat'}
        </span>
      </button>
    </div>
  );
};
