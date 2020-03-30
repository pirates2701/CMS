import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbEducationComponent } from './db-education.component';

describe('DbEducationComponent', () => {
  let component: DbEducationComponent;
  let fixture: ComponentFixture<DbEducationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbEducationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbEducationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
