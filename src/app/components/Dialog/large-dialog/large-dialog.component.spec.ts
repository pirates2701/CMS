import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LargeDialogComponent } from './large-dialog.component';

describe('LargeDialogComponent', () => {
  let component: LargeDialogComponent;
  let fixture: ComponentFixture<LargeDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LargeDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LargeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
