import React, { useState } from 'react';
import { roboIcon, userIcon } from '../utils/icons';

interface InsuranceScreenProps {
  onNext: () => void;
  setUserInfo: any;
  userInfo: any;
}

export const InsuranceScreen: React.FC<InsuranceScreenProps> = ({ onNext, setUserInfo, userInfo }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Now I need your insurance information:\n\n1. Your insurance provider\n2. Your insurance member ID",
    },
  ]);
  const [hasInitialized, setHasInitialized] = useState(false);

  // Simulate user response after component mounts
  React.useEffect(() => {
    if (hasInitialized) return;
    
    setHasInitialized(true);
    
    const timer1 = setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: 2,
          type: 'user',
          text: 'BlueCross and 8777804236',
        },
      ]);
      
      // Bot response
      const timer2 = setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: 3,
            type: 'bot',
            text: 'Scanning databases...',
          },
        ]);
        
        // Auto-advance after scanning
        const timer3 = setTimeout(() => {
          onNext();
        }, 2000);
        
        return () => clearTimeout(timer3);
      }, 1000);
      
      return () => clearTimeout(timer2);
    }, 1000);
    
    return () => clearTimeout(timer1);
  }, []);

  return (
    <div className="p-6 space-y-4 min-h-[600px] border-t-4 border-gray-100">
      {messages.map((msg) => (
        <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
          <div className="flex items-start space-x-2 max-w-[80%]">
            {msg.type === 'bot' && (
              <div className="w-8 h-8 bg-[#F0F4FF] rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                {roboIcon}
              </div>
            )}
            <div className={`px-4 py-3 rounded-lg ${
              msg.type === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-gray-100 text-gray-800 rounded-bl-none'
            }`}>
              <p className="whitespace-pre-line text-sm">{msg.text}</p>
            </div>
            {msg.type === 'user' && (
              <div className="w-8 h-8 bg-[#F0F4FF] rounded-full flex items-center justify-center text-white flex-shrink-0">
                {userIcon}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
