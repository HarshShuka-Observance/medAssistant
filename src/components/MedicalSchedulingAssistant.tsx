import React, { useState, useRef, useEffect } from 'react';
import { sendMessageIcon } from '../utils/icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addMessage, setInputText, clearInput } from '../store/chatSlice';
import { completeSection, setCurrentSection } from '../store/appSlice';
import { ChatScreen } from './ChatScreen';
import { InsuranceScreen } from './InsuranceScreen';
import { SelectionsScreen } from './SelectionsScreen';
import { CalendarScreen } from './CalendarScreen';
import { AppointmentDetailsScreen } from './AppointmentDetailsScreen';
import { RatingScreen } from './RatingScreen';

export const MedicalSchedulingAssistant: React.FC = () => {
  const dispatch = useAppDispatch();
  const inputText = useAppSelector((state) => state.chat.inputText);
  const messages = useAppSelector((state) => state.chat.messages);
  const { chatCompleted, insuranceCompleted, selectionsCompleted, calendarCompleted, appointmentDetailsCompleted } = useAppSelector((state) => state.app);

  const [userInfo, setUserInfo] = useState({
    name: '',
    dob: '',
    phone: '',
    email: '',
    doctor: '',
    clinic: '',
    confirmMethod: [] as string[],
    rating: '',
    feedback: '',
  });

  const [isInputEnabled, setIsInputEnabled] = useState(true);

  const chatRef = useRef<HTMLDivElement>(null);
  const insuranceRef = useRef<HTMLDivElement>(null);
  const selectionsRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const appointmentDetailsRef = useRef<HTMLDivElement>(null);
  const ratingRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Detect which screen is currently visible
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      
      const scrollTop = scrollContainerRef.current.scrollTop;
      const chatTop = chatRef.current?.offsetTop || 0;
      const selectionsTop = selectionsRef.current?.offsetTop || Infinity;
      const insuranceTop = insuranceRef.current?.offsetTop || Infinity;
      const appointmentDetailsTop = appointmentDetailsRef.current?.offsetTop || Infinity;
      
      // Enable input on Chat screen (before selections)
      const isOnChat = scrollTop >= chatTop && scrollTop < selectionsTop - 50;
      
      // Enable input on Insurance screen (between insurance and appointmentDetails)
      const isOnInsurance = calendarCompleted && 
                            insuranceCompleted === false && 
                            scrollTop >= insuranceTop - 50 && 
                            scrollTop < appointmentDetailsTop - 50;
      
      setIsInputEnabled(isOnChat || isOnInsurance);
    };

    const container = scrollContainerRef.current;
    if (container) {
      handleScroll(); // Check initial state
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [chatCompleted, calendarCompleted, insuranceCompleted, appointmentDetailsCompleted]);

  const handleSendMessage = () => {
    if (!inputText.trim() || !isInputEnabled) return;

    // Add user message to Redux store
    dispatch(addMessage({ type: 'user', text: inputText }));
    dispatch(clearInput());

    // Simulate bot response
    setTimeout(() => {
      if (messages.length === 1) {
        dispatch(addMessage({
          type: 'bot',
          text: `Perfect! I've collected your information:\nName: Sarah Johnson\nDate of Birth: 1985-03-15\nPhone: +18777804236\nEmail: smurf8050@gmail.com\nLet me check if you're a new or returning patient...`,
        }));
        
        setTimeout(() => {
          dispatch(addMessage({
            type: 'bot',
            text: 'Welcome Sarah Johnson! As a new patient, your initial consultation will be 60 minutes.',
          }));
        }, 1500);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header - Sticky */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-100 to-blue-50 px-6 py-8 text-center border-b-4 border-blue-600">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">
            Medical scheduling Assistant
          </h1>
          <p className="text-gray-600">
            Book your appointments through our intelligent scheduling system
          </p>
        </div>

        {/* Main Container */}
        <div className="flex flex-col h-[700px]">
          {/* Scrollable Content */}
          <div ref={scrollContainerRef} className="flex-1 overflow-y-auto scroll-smooth">
            <div ref={chatRef}>
              <ChatScreen 
                onNext={() => {
                  dispatch(completeSection('chat'));
                  scrollToSection(insuranceRef);
                }} 
              />
            </div>
            
            {chatCompleted && (
              <div ref={selectionsRef}>
                <SelectionsScreen 
                  onNext={() => {
                    dispatch(completeSection('selections'));
                    scrollToSection(calendarRef);
                  }} 
                  setUserInfo={setUserInfo} 
                  userInfo={userInfo} 
                />
              </div>
            )}
            
            {selectionsCompleted && (
              <div ref={calendarRef}>
                <CalendarScreen 
                  onNext={() => {
                    dispatch(completeSection('calendar'));
                    scrollToSection(insuranceRef);
                  }} 
                  userInfo={userInfo} 
                />
              </div>
            )}
            
            {calendarCompleted && (
              <div ref={insuranceRef}>
                <InsuranceScreen 
                  onNext={() => {
                    dispatch(completeSection('insurance'));
                    scrollToSection(appointmentDetailsRef);
                  }} 
                  setUserInfo={setUserInfo} 
                  userInfo={userInfo} 
                />
              </div>
            )}
            
            {insuranceCompleted && (
              <div ref={appointmentDetailsRef}>
                <AppointmentDetailsScreen 
                  onNext={() => {
                    dispatch(completeSection('appointmentDetails'));
                    scrollToSection(ratingRef);
                  }} 
                  userInfo={userInfo} 
                />
              </div>
            )}
            
            {appointmentDetailsCompleted && (
              <div ref={ratingRef}>
                <RatingScreen userInfo={userInfo} setUserInfo={setUserInfo} />
              </div>
            )}
          </div>

          {/* Fixed Input Box at Bottom */}
          <div className="border-t p-6 bg-gradient-to-b from-white to-gray-50">
            <div className="relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => dispatch(setInputText(e.target.value))}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder=""
                disabled={!isInputEnabled}
                className={`w-full px-5 py-4 pr-14 rounded-full border-0 focus:outline-none transition-all ${
                  !isInputEnabled ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                style={{
                  backgroundColor: isInputEnabled ? '#FFFFFF' : 'rgba(208, 212, 232, 0.3)',
                  boxShadow: isInputEnabled 
                    ? '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)' 
                    : '0 1px 3px rgba(0, 0, 0, 0.04)',
                }}
              />
              <button 
                onClick={handleSendMessage}
                className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 ${
                  !isInputEnabled ? 'text-gray-300 cursor-not-allowed' : 'text-blue-600 hover:text-blue-700'
                } transition-colors`}
                disabled={!isInputEnabled}
              >
                {sendMessageIcon}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};