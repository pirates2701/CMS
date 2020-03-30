import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddmembershipplanComponent } from './addmembershipplan.component';

describe('AddmembershipplanComponent', () => {
  let component: AddmembershipplanComponent;
  let fixture: ComponentFixture<AddmembershipplanComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddmembershipplanComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddmembershipplanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
