import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminfeaturedtherapistComponent } from './adminfeaturedtherapist.component';

describe('AdminfeaturedtherapistComponent', () => {
  let component: AdminfeaturedtherapistComponent;
  let fixture: ComponentFixture<AdminfeaturedtherapistComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminfeaturedtherapistComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminfeaturedtherapistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
