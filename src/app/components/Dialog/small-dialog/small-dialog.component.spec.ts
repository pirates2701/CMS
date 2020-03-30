import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { smallDialogComponent } from '../small-dialog/small-dialog.component';

describe('SmallDialogComponent', () => {
  let component: smallDialogComponent;
  let fixture: ComponentFixture<smallDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ smallDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(smallDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
