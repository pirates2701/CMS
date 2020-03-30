import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbAnnouncementsComponent } from './db-announcements.component';

describe('DbAnnouncementsComponent', () => {
  let component: DbAnnouncementsComponent;
  let fixture: ComponentFixture<DbAnnouncementsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbAnnouncementsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbAnnouncementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
