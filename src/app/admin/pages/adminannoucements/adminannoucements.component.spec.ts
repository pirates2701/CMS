import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminannoucementsComponent } from './adminannoucements.component';

describe('AdminannoucementsComponent', () => {
  let component: AdminannoucementsComponent;
  let fixture: ComponentFixture<AdminannoucementsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminannoucementsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminannoucementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
