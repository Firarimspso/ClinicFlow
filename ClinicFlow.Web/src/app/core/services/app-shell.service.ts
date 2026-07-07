import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppShellService {
  readonly navigationItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Patients', route: '/patients', icon: 'people' },
    { label: 'Doctors', route: '/doctors', icon: 'medical_services' },
    { label: 'Appointments', route: '/appointments', icon: 'event' },
    { label: 'Settings', route: '/settings', icon: 'settings' }
  ];
}
