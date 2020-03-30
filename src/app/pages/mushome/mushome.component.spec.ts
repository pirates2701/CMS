import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MushomeComponent } from './mushome.component';

describe('MushomeComponent', () => {
  let component: MushomeComponent;
  let fixture: ComponentFixture<MushomeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MushomeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MushomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
