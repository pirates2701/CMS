import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SimplyBookAppointmentComponent } from './simply-book-appointment.component';

describe('SimplyBookAppointmentComponent', () => {
  let component: SimplyBookAppointmentComponent;
  let fixture: ComponentFixture<SimplyBookAppointmentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SimplyBookAppointmentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SimplyBookAppointmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
