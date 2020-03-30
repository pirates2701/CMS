import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbInsuranceComponent } from './db-insurance.component';

describe('DbInsuranceComponent', () => {
  let component: DbInsuranceComponent;
  let fixture: ComponentFixture<DbInsuranceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbInsuranceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbInsuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
