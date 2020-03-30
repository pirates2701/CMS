import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvidercarouselComponent } from './providercarousel.component';

describe('ProvidercarouselComponent', () => {
  let component: ProvidercarouselComponent;
  let fixture: ComponentFixture<ProvidercarouselComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProvidercarouselComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProvidercarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
