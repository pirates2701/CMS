import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbAppointmentComponent } from './db-appointment.component';

describe('DbAppointmentComponent', () => {
  let component: DbAppointmentComponent;
  let fixture: ComponentFixture<DbAppointmentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbAppointmentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbAppointmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
