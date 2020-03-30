import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbEhrComponent } from './db-ehr.component';

describe('DbEhrComponent', () => {
  let component: DbEhrComponent;
  let fixture: ComponentFixture<DbEhrComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbEhrComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbEhrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
