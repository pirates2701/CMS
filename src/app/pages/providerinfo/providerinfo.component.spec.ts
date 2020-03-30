import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProviderinfoComponent } from './providerinfo.component';

describe('ProviderinfoComponent', () => {
  let component: ProviderinfoComponent;
  let fixture: ComponentFixture<ProviderinfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProviderinfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProviderinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
