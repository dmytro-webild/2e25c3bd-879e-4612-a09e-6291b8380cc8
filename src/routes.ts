export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/free-demo', label: 'Free Demo', pageFile: 'FreeDemoPage' },
  { path: '/book-appointment', label: 'Book Appointment', pageFile: 'BookAppointmentPage' },
  { path: '/book', label: 'Book Appointment', pageFile: 'BookAppointmentPage' },
  { path: '/contact', label: 'Contact Us', pageFile: 'ContactPage' },
];
