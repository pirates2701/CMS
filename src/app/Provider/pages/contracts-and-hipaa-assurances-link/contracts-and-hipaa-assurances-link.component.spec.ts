import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractsAndHipaaAssurancesLinkComponent } from './contracts-and-hipaa-assurances-link.component';

describe('ContractsAndHipaaAssurancesLinkComponent', () => {
  let component: ContractsAndHipaaAssurancesLinkComponent;
  let fixture: ComponentFixture<ContractsAndHipaaAssurancesLinkComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ContractsAndHipaaAssurancesLinkComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ContractsAndHipaaAssurancesLinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
