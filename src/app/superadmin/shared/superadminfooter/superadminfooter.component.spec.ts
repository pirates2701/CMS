import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SuperadminfooterComponent } from './superadminfooter.component';

describe('SuperadminfooterComponent', () => {
  let component: SuperadminfooterComponent;
  let fixture: ComponentFixture<SuperadminfooterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SuperadminfooterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SuperadminfooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
