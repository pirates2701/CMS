import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipagreementsviewComponent } from './membershipagreementsview.component';

describe('MembershipagreementsviewComponent', () => {
  let component: MembershipagreementsviewComponent;
  let fixture: ComponentFixture<MembershipagreementsviewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MembershipagreementsviewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MembershipagreementsviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
