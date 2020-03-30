import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SuperadminheaderComponent } from './superadminheader.component';

describe('SuperadminheaderComponent', () => {
  let component: SuperadminheaderComponent;
  let fixture: ComponentFixture<SuperadminheaderComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SuperadminheaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SuperadminheaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
