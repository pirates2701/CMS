import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbblogarticleComponent } from './dbblogarticle.component';

describe('DbblogarticleComponent', () => {
  let component: DbblogarticleComponent;
  let fixture: ComponentFixture<DbblogarticleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbblogarticleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbblogarticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
