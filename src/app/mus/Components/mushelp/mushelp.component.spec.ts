import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MushelpComponent } from './mushelp.component';

describe('MushelpComponent', () => {
  let component: MushelpComponent;
  let fixture: ComponentFixture<MushelpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MushelpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MushelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
