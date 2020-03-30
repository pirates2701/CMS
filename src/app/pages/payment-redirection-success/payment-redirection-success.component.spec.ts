import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentRedirectionSuccessComponent } from './payment-redirection-success.component';

describe('PaymentRedirectionSuccessComponent', () => {
  let component: PaymentRedirectionSuccessComponent;
  let fixture: ComponentFixture<PaymentRedirectionSuccessComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentRedirectionSuccessComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentRedirectionSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
