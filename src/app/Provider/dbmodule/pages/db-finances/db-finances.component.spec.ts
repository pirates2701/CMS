import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbFinancesComponent } from './db-finances.component';

describe('DbFinancesComponent', () => {
  let component: DbFinancesComponent;
  let fixture: ComponentFixture<DbFinancesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbFinancesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbFinancesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
