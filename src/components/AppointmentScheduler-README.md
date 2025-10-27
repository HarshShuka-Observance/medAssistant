# AppointmentScheduler Component

A React component for scheduling medical appointments using FHIR APIs. This component provides a calendar interface for selecting available dates and time slots, integrated with Schedule, Slot, and Appointment FHIR APIs.

## Features

- 📅 **Calendar UI**: Interactive calendar with date selection
- ⏰ **Time Slot Selection**: Display and select available time slots
- 🌐 **Timezone Support**: Timezone selector for different regions
- 🔄 **API Integration**: Full integration with FHIR Schedule, Slot, and Appointment APIs
- ✅ **Disabled Dates**: Automatically disables unavailable dates
- 🎨 **Modern UI**: Clean, responsive design matching the reference image

## Installation

The component uses the following dependencies:
- `react-datepicker`: For calendar UI
- `date-fns`: For date manipulation and formatting

```bash
npm install react-datepicker date-fns @types/react-datepicker
```

## Usage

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
| `practiceCode` | `string` | Yes | - | The practice code for FHIR API |
| `actorId` | `string` | Yes | - | The actor ID (provider ID) |
| `locationId` | `string` | Yes | - | The location ID |
| `slotType` | `string` | No | `'NP'` | The slot type (e.g., 'NP' for New Patient) |
| `slotsCount` | `number` | No | `10` | Number of slots to fetch |
| `fqdn` | `string` | No | `'healow-preprod.healow.com'` | The FHIR server FQDN |
| `onAppointmentBooked` | `(data: any) => void` | No | - | Callback when appointment is booked |

## API Integration

### Schedule API
The component fetches available schedules on mount:
```
GET https://{FQDN}/apps/api/v1/fhir/{PracticeCode}/dstu2/Schedule?actor={ID}&date=gt{date}&type=none&identifier=none&actor.location={ID}
```

Only dates returned in the `planningHorizon` will be enabled in the calendar.

### Slot API
When a date is selected, the component fetches available slots:
```
GET https://{FQDN}/apps/api/v1/fhir/{PracticeCode}/dstu2/Slot?schedule={ID}&slottype={string}&slots_count={number}&identifier=none&start=
```

Only slots with `freeBusyType: "free"` are displayed as available.

### Appointment API
When a time slot is selected and confirmed, the component books the appointment:
```
POST https://{FQDN}/apps/api/v1/fhir/{PracticeCode}/dstu2/Appointment
```

Payload includes:
- `status`: 'pending'
- `serviceType`: Slot type information
- `slot`: Reference to selected slot
- `start` and `end`: Time slot details
- `participant`: Actor information

## Styling

The component uses Tailwind CSS for styling. Custom styles for the calendar are defined in `src/index.css`:

- `.react-datepicker`: Calendar container styles
- `.available-date`: Available dates highlighting
- `.disabled-date`: Disabled dates styling

## Example Flow

1. Component mounts and fetches available schedules
2. Calendar displays with only available dates enabled
3. User selects a date
4. Component fetches available slots for that date
5. Time slots are displayed
6. User selects a time slot
7. User clicks "Book Appointment"
8. Appointment is created via POST API
9. Success callback is triggered with appointment data

## Error Handling

The component handles errors gracefully:
- API errors are displayed in a red error banner
- Loading states are shown during API calls
- Empty states are shown when no slots are available

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile and desktop

## License

MIT


