import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MusComponent } from './mus.component';

describe('MusComponent', () => {
  let component: MusComponent;
  let fixture: ComponentFixture<MusComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MusComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
