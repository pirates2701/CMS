import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentCodeInjectionComponent } from './appointment-code-injection.component';

describe('AppointmentCodeInjectionComponent', () => {
  let component: AppointmentCodeInjectionComponent;
  let fixture: ComponentFixture<AppointmentCodeInjectionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AppointmentCodeInjectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppointmentCodeInjectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
