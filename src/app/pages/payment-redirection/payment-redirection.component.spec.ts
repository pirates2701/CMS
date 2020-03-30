import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentRedirectionComponent } from './payment-redirection.component';

describe('PaymentRedirectionComponent', () => {
  let component: PaymentRedirectionComponent;
  let fixture: ComponentFixture<PaymentRedirectionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentRedirectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentRedirectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
