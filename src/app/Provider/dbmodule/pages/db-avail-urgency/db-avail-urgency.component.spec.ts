import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbAvailUrgencyComponent } from './db-avail-urgency.component';

describe('DbAvailUrgencyComponent', () => {
  let component: DbAvailUrgencyComponent;
  let fixture: ComponentFixture<DbAvailUrgencyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbAvailUrgencyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbAvailUrgencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
