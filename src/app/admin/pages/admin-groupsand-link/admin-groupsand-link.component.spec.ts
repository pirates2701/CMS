import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminGroupsandLinkComponent } from './admin-groupsand-link.component';

describe('AdminGroupsandLinkComponent', () => {
  let component: AdminGroupsandLinkComponent;
  let fixture: ComponentFixture<AdminGroupsandLinkComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminGroupsandLinkComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminGroupsandLinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
