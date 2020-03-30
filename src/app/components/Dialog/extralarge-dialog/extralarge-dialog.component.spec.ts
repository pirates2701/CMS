import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtralargeDialogComponent } from './extralarge-dialog.component';

describe('ExtralargeDialogComponent', () => {
  let component: ExtralargeDialogComponent;
  let fixture: ComponentFixture<ExtralargeDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ExtralargeDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExtralargeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
