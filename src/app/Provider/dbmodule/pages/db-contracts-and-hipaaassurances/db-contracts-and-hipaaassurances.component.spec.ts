import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbContractsAndHipaaassurancesComponent } from './db-contracts-and-hipaaassurances.component';

describe('DbContractsAndHipaaassurancesComponent', () => {
  let component: DbContractsAndHipaaassurancesComponent;
  let fixture: ComponentFixture<DbContractsAndHipaaassurancesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbContractsAndHipaaassurancesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbContractsAndHipaaassurancesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
