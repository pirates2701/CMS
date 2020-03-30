import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymenttransactionsComponent } from './paymenttransactions.component';

describe('PaymenttransactionsComponent', () => {
  let component: PaymenttransactionsComponent;
  let fixture: ComponentFixture<PaymenttransactionsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymenttransactionsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymenttransactionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
