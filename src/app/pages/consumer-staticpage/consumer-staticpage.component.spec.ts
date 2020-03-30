import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumerStaticpageComponent } from './consumer-staticpage.component';

describe('ConsumerStaticpageComponent', () => {
  let component: ConsumerStaticpageComponent;
  let fixture: ComponentFixture<ConsumerStaticpageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsumerStaticpageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsumerStaticpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
