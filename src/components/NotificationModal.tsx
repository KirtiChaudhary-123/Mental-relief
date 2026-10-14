import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  ExternalLink, 
  Trash2, 
  Sparkles,
  Volume2
} from 'lucide-react';
import { 
  getPaymentNotifications, 
  PaymentNotification, 
  requestNotificationPermission, 
  sendRealPaymentNotification, 
  playPaymentChime 
} from '../utils/notifications';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({ isOpen, onClose }) => {
  const [notifications, setNotifications] = useState<PaymentNotification[]>([]);
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [testSent, setTestSent] = useState<boolean>(false);

  const loadNotifications = () => {
    setNotifications(getPaymentNotifications());
    localStorage.setItem('mental_relief_unread_notifications_count', '0');
  };

  useEffect(() => {
    if (isOpen) {
      loadNotifications();
      if ('Notification' in window) {
        setHasPermission(Notification.permission === 'granted');
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleNew = () => {
      loadNotifications();
    };
    window.addEventListener('new_payment_notification', handleNew);
    return () => window.removeEventListener('new_payment_notification', handleNew);
  }, []);

  if (!isOpen) return null;

  const handleEnablePermissions = async () => {
    const granted = await requestNotificationPermission();
    setHasPermission(granted);
    if (granted) {
      playPaymentChime();
    }
  };

  const handleSendTestNotification = async () => {
    setTestSent(true);
    await sendRealPaymentNotification({
      userName: 'Live Test Payer',
      userEmail: 'kirti.chaudhary.ug24@nsut.ac.in',
      planName: 'Plan ₹150 for 3 Months',
      amount: 150,
      duration: '3 Months Full Access',
      utrNumber: `TEST_${Math.floor(100000000000 + Math.random() * 900000000000)}`
    });
    loadNotifications();
    setTimeout(() => setTestSent(false), 2500);
  };

  const handleClearAll = () => {
    localStorage.removeItem('mental_relief_real_payment_notifications');
    setNotifications([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-900 via-stone-900 to-[#002E6E] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-300">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg flex items-center gap-2">
                <span>Real Payment Notifications</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Live Alert Feed
                </span>
              </h3>
              <p className="text-xs text-stone-300">
                Connected to Paytm QR payments &amp; kirti.chaudhary.ug24@nsut.ac.in
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-stone-300 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Controls & OS Permissions Bar */}
        <div className="p-3 bg-stone-100/80 dark:bg-slate-800/60 border-b border-stone-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            {!hasPermission ? (
              <button
                onClick={handleEnablePermissions}
                className="px-2.5 py-1 rounded-lg bg-teal-800 hover:bg-teal-700 text-white font-semibold text-[11px] flex items-center gap-1.5 cursor-pointer"
              >
                <Bell className="w-3 h-3" />
                <span>Enable Browser Popups</span>
              </button>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold text-[11px] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>OS Desktop Notifications Active</span>
              </span>
            )}

            <button
              onClick={() => playPaymentChime()}
              className="px-2 py-1 rounded-lg bg-stone-200 dark:bg-slate-700 hover:bg-stone-300 text-stone-700 dark:text-stone-300 text-[11px] font-medium flex items-center gap-1 cursor-pointer"
              title="Test audio chime"
            >
              <Volume2 className="w-3 h-3" />
              <span>Chime</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSendTestNotification}
              disabled={testSent}
              className="px-2.5 py-1 rounded-lg bg-[#002E6E] hover:bg-[#003B8E] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3 h-3 text-[#00BAF2]" />
              <span>{testSent ? 'Fired Alert!' : 'Test Real Alert'}</span>
            </button>

            {notifications.length > 0 && (
              <button
                onClick={handleClearAll}
                className="p-1 text-stone-400 hover:text-rose-500 transition cursor-pointer"
                title="Clear all notification history"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Notification Feed Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-12 space-y-2 text-stone-500 dark:text-slate-400">
              <div className="w-12 h-12 rounded-full bg-stone-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-stone-400">
                <Bell className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold">No payments recorded yet</p>
              <p className="text-xs max-w-xs mx-auto">
                Whenever anyone scans the Paytm QR code and activates Plan ₹150 for 3 Months, a real notification will pop up on your screen and sound an audio alert!
              </p>
              <button
                onClick={handleSendTestNotification}
                className="mt-2 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
              >
                Send a real test notification now →
              </button>
            </div>
          ) : (
            notifications.map((notif) => (
              <div 
                key={notif.id}
                className="p-3.5 rounded-2xl bg-stone-50 dark:bg-slate-800/80 border border-stone-200/90 dark:border-slate-700/80 space-y-2 hover:shadow-xs transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-xs text-stone-900 dark:text-white">
                        ₹{notif.amount} Paid via Paytm QR
                      </span>
                      <span className="ml-1.5 text-[10px] font-semibold text-teal-700 dark:text-teal-300 bg-teal-100/70 dark:bg-teal-900/40 px-2 py-0.2 rounded-md">
                        {notif.planName}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] text-stone-400 flex items-center gap-1 shrink-0 font-mono">
                    <Clock className="w-3 h-3" />
                    {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-stone-100 dark:border-slate-700/50">
                  <div>
                    <span className="text-stone-400 block text-[10px]">Payer:</span>
                    <span className="font-medium text-stone-700 dark:text-stone-300 truncate block">
                      {notif.userEmail}
                    </span>
                  </div>

                  <div>
                    <span className="text-stone-400 block text-[10px]">12-Digit UTR / Ref No:</span>
                    <span className="font-mono font-bold text-[#002E6E] dark:text-[#00BAF2] truncate block">
                      {notif.utrNumber}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] text-stone-400 pt-1 flex items-center justify-between">
                  <span>Duration: <strong>{notif.duration}</strong></span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Real Alert Dispatched
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-stone-50 dark:bg-slate-900 border-t border-stone-200 dark:border-slate-800 text-[11px] text-stone-500 dark:text-slate-400 text-center">
          Payment confirmations send real alerts directly to your browser &amp; notification center.
        </div>
      </div>
    </div>
  );
};
