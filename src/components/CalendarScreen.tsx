import React from 'react';
import { roboIcon } from '../utils/icons';

interface CalendarScreenProps {
  onNext: () => void;
  userInfo: any;
}

export const CalendarScreen: React.FC<CalendarScreenProps> = ({ onNext, userInfo }) => {
  const calendlyRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // Check if Calendly script is already loaded
    const initCalendly = () => {
      if (window.Calendly && calendlyRef.current) {
        window.Calendly.initInlineWidget({
          url: 'https://calendly.com/harshs-observancegroup',
          parentElement: calendlyRef.current,
          prefill: {
            name: userInfo.name || 'Sarah Johnson',
            email: userInfo.email || 'smurf8050@gmail.com',
          },
          utm: {},
        });
      }
    };

    // Load Calendly script if not already loaded
    if (!window.Calendly) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = initCalendly;
      document.body.appendChild(script);

      return () => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    } else {
      initCalendly();
    }
  }, [userInfo]);

  return (
    <div className="border-t-4 border-gray-100">
      {/* Chat Message */}
      <div className="p-6 bg-gray-50">
        <div className="flex items-start space-x-2">
          <div className="w-8 h-8 bg-[#F0F4FF] rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
            {roboIcon}
          </div>
          <div className="px-4 py-3 rounded-lg bg-gray-100 text-gray-800 rounded-bl-none max-w-[80%]">
            <p className="text-sm">Choose a date and time that works best for your appointment with Dr. Jeffrey Rumbyrt.</p>
          </div>
        </div>
      </div>

      {/* Calendly Widget - Full Width */}
      <div 
        ref={calendlyRef}
        className="calendly-inline-widget w-full" 
        style={{ minWidth: '100%', height: '700px' }}
      />

      <div className="p-6 flex justify-end">
        <button
          onClick={onNext}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

// Extend Window interface for Calendly
declare global {
  interface Window {
    Calendly: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: {
          name?: string;
          email?: string;
        };
        utm?: Record<string, unknown>;
      }) => void;
    };
  }
}
