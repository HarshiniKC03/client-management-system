import { Routes } from '@angular/router';
import { CreateClientComponent } from './create-client/create-client.component';
import { MeetingScheduleComponent } from './meeting-schedule/meeting-schedule.component';

export const routes: Routes = [
  { path: '', component: CreateClientComponent },
  { path: 'meeting', component: MeetingScheduleComponent }
];