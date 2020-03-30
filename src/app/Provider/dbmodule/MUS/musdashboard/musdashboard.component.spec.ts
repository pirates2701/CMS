import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MusdashboardComponent } from './musdashboard.component';

describe('MusdashboardComponent', () => {
  let component: MusdashboardComponent;
  let fixture: ComponentFixture<MusdashboardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MusdashboardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MusdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
