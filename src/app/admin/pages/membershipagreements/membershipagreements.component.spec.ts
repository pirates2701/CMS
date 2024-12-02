import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipagreementsComponent } from './membershipagreements.component';

describe('MembershipagreementsComponent', () => {
  let component: MembershipagreementsComponent;
  let fixture: ComponentFixture<MembershipagreementsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MembershipagreementsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MembershipagreementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
