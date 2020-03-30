import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarsouelFullInformationComponent } from './carsouel-full-information.component';

describe('CarsouelFullInformationComponent', () => {
  let component: CarsouelFullInformationComponent;
  let fixture: ComponentFixture<CarsouelFullInformationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CarsouelFullInformationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CarsouelFullInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
