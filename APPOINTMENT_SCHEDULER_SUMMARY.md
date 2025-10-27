# AppointmentScheduler Component - Summary

## Overview
Created a new React component `AppointmentScheduler` that provides a calendar and time slot selection UI integrated with FHIR APIs for medical appointment scheduling.

## Files Created/Modified

### New Files:
1. **`src/components/AppointmentScheduler.tsx`** - Main component file
2. **`src/components/AppointmentScheduler-README.md`** - Documentation
3. **`src/App-demo.tsx`** - Demo implementation

### Modified Files:
1. **`src/App.tsx`** - Updated to showcase the AppointmentScheduler component
2. **`src/index.css`** - Added calendar styling
3. **`package.json`** - Added dependencies (react-datepicker, date-fns, @types/react-datepicker)

## Key Features

### 1. Calendar UI
- Uses `react-datepicker` library for calendar display
- Only enables dates returned from Schedule API
- Disables all other dates
- Shows month navigation
- Highlights available dates

### 2. Time Slot Selection
- Displays available time slots for selected date
- Shows time in 12-hour format (e.g., "10:00 AM")
- Only shows slots with `freeBusyType: "free"`
- Scrollable list for multiple slots
- Visual feedback on selection

### 3. API Integration

#### Schedule API
- Fetches available schedules on component mount
- URL: `https://{FQDN}/apps/api/v1/fhir/{PracticeCode}/dstu2/Schedule`
- Maps dates to schedule IDs for proper slot fetching
- Only dates in `planningHorizon` are enabled

#### Slot API
- Fetches slots when a date is selected
- URL: `https://{FQDN}/apps/api/v1/fhir/{PracticeCode}/dstu2/Slot`
- Uses the correct schedule ID for the selected date
- Displays only free slots

#### Appointment API
- Books appointment when time slot is selected
- URL: `https://{FQDN}/apps/api/v1/fhir/{PracticeCode}/dstu2/Appointment`
- POST request with appointment payload
- Includes slot reference, start/end times, and participant info

### 4. UI/UX Features
- Timezone selector (Asia/Calcutta, America/New_York, etc.)
- Loading states during API calls
- Error handling with user-friendly messages
- Success confirmation after booking
- Responsive design for mobile and desktop
- Matches the reference image design

## Usage Example

```tsx
import { AppointmentScheduler } from './components/AppointmentScheduler';

function App() {
  return (
    <AppointmentScheduler
      practiceCode="IFDECD"
      actorId="2002001597"
      locationId="3"
      slotType="NP"
      slotsCount={10}
      fqdn="healow-preprod.healow.com"
      onAppointmentBooked={(appointmentData) => {
        console.log('Appointment booked:', appointmentData);
      }}
    />
  );
}
```

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `practiceCode` | `string` | Yes | - | FHIR practice code |
| `actorId` | `string` | Yes | - | Provider/actor ID |
| `locationId` | `string` | Yes | - | Location ID |
| `slotType` | `string` | No | `'NP'` | Slot type (NP, etc.) |
| `slotsCount` | `number` | No | `10` | Number of slots to fetch |
| `fqdn` | `string` | No | `'healow-preprod.healow.com'` | FHIR server |
| `onAppointmentBooked` | `function` | No | - | Callback on booking |

## Component Flow

1. **Mount** → Fetch schedules from Schedule API
2. **Date Selection** → Fetch slots from Slot API for selected date
3. **Time Selection** → User selects a time slot
4. **Booking** → POST to Appointment API
5. **Success** → Trigger callback with appointment data

## Styling

Custom CSS added to `src/index.css`:
- Calendar container styles
- Available date highlighting
- Disabled date styling
- Navigation button styles
- Hover effects

## Testing

To test the component:
1. Run `npm run dev`
2. The component will be displayed in the browser
3. Select an available date
4. Select a time slot
5. Click "Book Appointment"

## Notes

- The component handles CORS issues gracefully
- Error messages are displayed to users
- Loading states prevent multiple simultaneous requests
- Date filtering ensures only available dates are selectable
- Multiple schedules are supported with proper date-to-schedule mapping


