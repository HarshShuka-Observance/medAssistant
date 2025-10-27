import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, parseISO, isValid } from 'date-fns';

interface ScheduleResource {
  resourceType: string;
  id: string;
  actor: {
    reference: string;
  };
  planningHorizon: {
    start: string;
    end: string;
  };
}

interface ScheduleBundle {
  resourceType: string;
  id: string;
  type: string;
  total: number;
  entry: Array<{
    fullUrl: string;
    resource: ScheduleResource;
  }>;
}

interface SlotResource {
  resourceType: string;
  id: string;
  type: {
    coding: Array<{
      system: string;
      code: string;
      display: string;
    }>;
  };
  schedule: {
    reference: string;
  };
  freeBusyType: string;
  start: string;
  end: string;
}

interface SlotBundle {
  resourceType: string;
  id: string;
  type: string;
  total: number;
  entry: Array<{
    fullUrl: string;
    resource: SlotResource;
  }>;
}

interface AppointmentData {
  resourceType: string;
  id: string;
  status: string;
  [key: string]: unknown;
}

interface AppointmentSchedulerProps {
  practiceCode: string;
  actorId: string;
  locationId: string;
  slotType?: string;
  slotsCount?: number;
  fqdn?: string;
  authToken?: string;
  onAppointmentBooked?: (appointmentData: AppointmentData) => void;
}

export const AppointmentScheduler: React.FC<AppointmentSchedulerProps> = ({
  practiceCode,
  actorId,
  locationId,
  slotType = 'NP',
  slotsCount = 10,
  fqdn = 'healow-preprod.healow.com',
  authToken,
  onAppointmentBooked,
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [availableSlots, setAvailableSlots] = useState<SlotResource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'booking' | 'success' | 'error'>('idle');
  const [scheduleMap, setScheduleMap] = useState<Map<string, string>>(new Map());

  // Fetch available schedules
  useEffect(() => {
    const fetchSchedules = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const startDate = format(new Date(), 'yyyy-MM-dd');
        const url = `/api/apps/fhir/Schedule?actor=${actorId}&actor.location=${locationId}&date=gt${startDate}&identifier=none&practice_code=${practiceCode}&type=none`;

        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };
        
        if (authToken) {
          headers['Authorization'] = `Bearer ${authToken}`;
        }
        
        const response = await fetch(url, { headers });
        
        if (!response.ok) {
          throw new Error(`Failed to fetch schedules: ${response.statusText}`);
        }
        
        const data: ScheduleBundle = await response.json();
        
        if (data.entry && data.entry.length > 0) {
          const dates: Date[] = [];
          const dateToScheduleMap = new Map<string, string>();
          
          data.entry.forEach(entry => {
            const startDate = parseISO(entry.resource.planningHorizon.start);
            if (isValid(startDate)) {
              const dateKey = format(startDate, 'yyyy-MM-dd');
              dates.push(startDate);
              dateToScheduleMap.set(dateKey, entry.resource.id);
            }
          });
          
          setAvailableDates(dates);
          setScheduleMap(dateToScheduleMap);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch schedules');
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, [practiceCode, actorId, locationId, fqdn, authToken]);

  // Fetch available slots when a date is selected
  useEffect(() => {
    const fetchSlots = async () => {
      if (!selectedDate) return;
      
      // Get the schedule ID for the selected date
      const dateKey = format(selectedDate, 'yyyy-MM-dd');
      const dateScheduleId = scheduleMap.get(dateKey);
      
      if (!dateScheduleId) {
        setAvailableSlots([]);
        return;
      }
      
      setLoading(true);
      setError(null);
      
      try {
        const url = `/api/apps/fhir/Slot?schedule=${dateScheduleId}&slottype=${slotType}&slot-count=${slotsCount}&practice_code=${practiceCode}`;
        
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };
        
        if (authToken) {
          headers['Authorization'] = `Bearer ${authToken}`;
        }
        
        const response = await fetch(url, { headers });
        
        if (!response.ok) {
          throw new Error(`Failed to fetch slots: ${response.statusText}`);
        }
        
        const data: SlotBundle = await response.json();
        
        if (data.entry && data.entry.length > 0) {
          const slots = data.entry.map(entry => entry.resource);
          setAvailableSlots(slots);
        } else {
          setAvailableSlots([]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch slots');
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [selectedDate, scheduleMap, practiceCode, slotType, slotsCount, fqdn, authToken]);

  // Book appointment
  const handleBookAppointment = async () => {
    if (!selectedSlot || !selectedDate) return;
    
    setBookingStatus('booking');
    
    try {
      const selectedSlotData = availableSlots.find(slot => slot.id === selectedSlot);
      
      if (!selectedSlotData) {
        throw new Error('Selected slot not found');
      }

      const appointmentPayload = {
        resourceType: 'Appointment',
        status: 'pending',
        serviceType: [{
          coding: [{
            system: 'Internal',
            code: slotType,
            display: selectedSlotData.type.coding[0]?.display || 'Appointment'
          }]
        }],
        slot: [{
          reference: `Slot/${selectedSlotData.id}`
        }],
        start: selectedSlotData.start,
        end: selectedSlotData.end,
        participant: [{
          actor: {
            reference: actorId
          },
          status: 'accepted'
        }]
      };

      const url = `/api/apps/fhir/Appointment`;
      
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      
      if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
      }
      
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(appointmentPayload),
      });

      if (!response.ok) {
        throw new Error(`Failed to book appointment: ${response.statusText}`);
      }

      const appointmentData = await response.json();
      
      setBookingStatus('success');
      
      if (onAppointmentBooked) {
        onAppointmentBooked(appointmentData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to book appointment');
      setBookingStatus('error');
    }
  };

  // Filter dates to only show available dates
  const filterDate = (date: Date) => {
    return availableDates.some(availableDate => 
      format(availableDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );
  };

  // Format time slot display
  const formatTimeSlot = (startTime: string) => {
    try {
      const date = parseISO(startTime);
      if (isValid(date)) {
        return format(date, 'h:mm a');
      }
      return startTime;
    } catch {
      return startTime;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-100 to-blue-50 px-6 py-6 border-b-4 border-blue-600">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">Schedule Appointment</h2>
        <p className="text-gray-600">Select a date and time for your appointment</p>
      </div>

      {/* Content */}
      <div className="p-6">
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Calendar Section */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Select Date</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Timezone
                </label>
                <div className="flex items-center space-x-2 p-2 border border-gray-300 rounded-lg bg-gray-50">
                  <span className="text-gray-600">🌐</span>
                  <select className="flex-1 bg-transparent border-none outline-none text-gray-700">
                    <option value="Asia/Calcutta">Asia/Calcutta</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="America/Los_Angeles">America/Los_Angeles</option>
                    <option value="Europe/London">Europe/London</option>
                  </select>
                </div>
              </div>

              <div className="calendar-container mx-auto">
                <DatePicker
                  selected={selectedDate}
                  onChange={(date: Date | null) => {
                    setSelectedDate(date);
                    setSelectedSlot(null);
                  }}
                  filterDate={filterDate}
                  inline
                  className="w-full"
                  disabled={loading}
                  highlightDates={availableDates}
                  dayClassName={(date) => {
                    const dateStr = format(date, 'yyyy-MM-dd');
                    const isAvailable = availableDates.some(availDate => 
                      format(availDate, 'yyyy-MM-dd') === dateStr
                    );
                    return isAvailable 
                      ? 'available-date hover:bg-blue-100 cursor-pointer' 
                      : 'disabled-date text-gray-400 cursor-not-allowed';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Time Slots Section */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Select Time</h3>
              
              {loading && (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              )}

              {!loading && selectedDate && (
                <div className="border border-gray-200 rounded-lg overflow-hidden max-h-96 overflow-y-auto">
                  {availableSlots.length > 0 ? (
                    <div className="divide-y divide-gray-200">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => setSelectedSlot(slot.id)}
                          className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors ${
                            selectedSlot === slot.id
                              ? 'bg-blue-600 text-white'
                              : 'bg-white text-gray-800'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">
                              {formatTimeSlot(slot.start)}
                            </span>
                            {slot.freeBusyType === 'free' && (
                              <span className={`text-xs px-2 py-1 rounded ${
                                selectedSlot === slot.id
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-green-100 text-green-700'
                              }`}>
                                Available
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-gray-500">
                      No available time slots for this date
                    </div>
                  )}
                </div>
              )}

              {!selectedDate && !loading && (
                <div className="border border-gray-200 rounded-lg p-8 text-center text-gray-500">
                  Please select a date to view available time slots
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Booking Button */}
        {selectedSlot && selectedDate && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleBookAppointment}
              disabled={bookingStatus === 'booking'}
              className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                bookingStatus === 'booking'
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              } text-white`}
            >
              {bookingStatus === 'booking' ? 'Booking...' : 'Book Appointment'}
            </button>
          </div>
        )}

        {/* Success Message */}
        {bookingStatus === 'success' && (
          <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            Appointment booked successfully!
          </div>
        )}
      </div>

    </div>
  );
};

