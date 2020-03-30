import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MussiteunderconstructionComponent } from './mussiteunderconstruction.component';

describe('MussiteunderconstructionComponent', () => {
  let component: MussiteunderconstructionComponent;
  let fixture: ComponentFixture<MussiteunderconstructionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MussiteunderconstructionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MussiteunderconstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
