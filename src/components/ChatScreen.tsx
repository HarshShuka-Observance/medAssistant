import React, { useEffect } from 'react';
import { roboIcon, userIcon } from '../utils/icons';
import { useAppSelector } from '../store/hooks';

interface ChatScreenProps {
  onNext: () => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({ onNext }) => {
  const messages = useAppSelector((state) => state.chat.messages);

  // Auto-scroll to next section when chat is completed
  useEffect(() => {
    // Check if we received the final welcome message
    const lastMessage = messages[messages.length - 1];
    if (messages.length >= 3 && 
        lastMessage?.type === 'bot' && 
        lastMessage?.text.includes('Welcome Sarah Johnson')) {
      // Wait a bit then scroll to next section
      setTimeout(() => {
        onNext();
      }, 2000);
    }
  }, [messages, onNext]);

  return (
    <div className="p-6 space-y-4 min-h-[600px]">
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