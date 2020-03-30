import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfooterComponent } from './profooter.component';

describe('ProfooterComponent', () => {
  let component: ProfooterComponent;
  let fixture: ComponentFixture<ProfooterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProfooterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
