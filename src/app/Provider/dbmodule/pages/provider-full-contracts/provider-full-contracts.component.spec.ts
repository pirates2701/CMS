import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProviderFullContractsComponent } from './provider-full-contracts.component';

describe('ProviderFullContractsComponent', () => {
  let component: ProviderFullContractsComponent;
  let fixture: ComponentFixture<ProviderFullContractsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProviderFullContractsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProviderFullContractsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
