import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminmembershipplanComponent } from './adminmembershipplan.component';

describe('AdminmembershipplanComponent', () => {
  let component: AdminmembershipplanComponent;
  let fixture: ComponentFixture<AdminmembershipplanComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminmembershipplanComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminmembershipplanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
