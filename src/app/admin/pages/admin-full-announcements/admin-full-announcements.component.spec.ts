import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminFullAnnouncementsComponent } from './admin-full-announcements.component';

describe('AdminFullAnnouncementsComponent', () => {
  let component: AdminFullAnnouncementsComponent;
  let fixture: ComponentFixture<AdminFullAnnouncementsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminFullAnnouncementsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminFullAnnouncementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
