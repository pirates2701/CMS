import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SeemoredocumentComponent } from './seemoredocument.component';

describe('SeemoredocumentComponent', () => {
  let component: SeemoredocumentComponent;
  let fixture: ComponentFixture<SeemoredocumentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SeemoredocumentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeemoredocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
