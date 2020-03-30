import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SuperadminsidebarComponent } from './superadminsidebar.component';

describe('SuperadminsidebarComponent', () => {
  let component: SuperadminsidebarComponent;
  let fixture: ComponentFixture<SuperadminsidebarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SuperadminsidebarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SuperadminsidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
