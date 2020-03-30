import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProsignupComponent } from './prosignup.component';

describe('ProsignupComponent', () => {
  let component: ProsignupComponent;
  let fixture: ComponentFixture<ProsignupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProsignupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProsignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
