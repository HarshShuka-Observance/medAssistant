import './App.css';
import { AppointmentScheduler } from './components/AppointmentScheduler';

function App() {
  return (
    <div className="App">
      {/* <MedicalSchedulingAssistant /> */}
      {/* <HealowEmbed /> */}
      <div className="min-h-screen flex items-center justify-center p-4">
        <AppointmentScheduler
          practiceCode="IFDECD"
          actorId="2002001592"
          locationId="2"
          slotType="NP"
          slotsCount={10}
          fqdn="healow-preprod.healow.com"
          authToken="AA1.W4QVB2DN3QsEwi03tTVtYLYxUtmWQY2SC1y2wAhGMlR6-k4esy_Cm54f7DDj8ZH8nj5AtYIemho9vxQwQrX95KtoXWM7IN625l4tp29DI6aLLDUqVRFQPhTHo-27GgdPmhZLKdH6tgUNVPdjSjB9zbjO0LqGTk6L0NSqQFaelW6HaKIQ9-HaURIGpoqKYsP7"
          onAppointmentBooked={(appointmentData) => {
            console.log('Appointment booked:', appointmentData);
            alert('Appointment booked successfully!');
          }}
        />
      </div>
    </div>
  );
}

export default App;
