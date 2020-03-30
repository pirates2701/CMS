import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStripeCouponsComponent } from './add-stripe-coupons.component';

describe('AddStripeCouponsComponent', () => {
  let component: AddStripeCouponsComponent;
  let fixture: ComponentFixture<AddStripeCouponsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddStripeCouponsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddStripeCouponsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
