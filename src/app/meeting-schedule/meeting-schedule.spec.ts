import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetingSchedule } from './meeting-schedule';

describe('MeetingSchedule', () => {
  let component: MeetingSchedule;
  let fixture: ComponentFixture<MeetingSchedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetingSchedule],
    }).compileComponents();

    fixture = TestBed.createComponent(MeetingSchedule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
