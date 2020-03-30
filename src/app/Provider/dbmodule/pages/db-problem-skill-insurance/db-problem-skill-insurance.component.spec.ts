import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbProblemSkillInsuranceComponent } from './db-problem-skill-insurance.component';

describe('DbProblemSkillInsuranceComponent', () => {
  let component: DbProblemSkillInsuranceComponent;
  let fixture: ComponentFixture<DbProblemSkillInsuranceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbProblemSkillInsuranceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbProblemSkillInsuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
