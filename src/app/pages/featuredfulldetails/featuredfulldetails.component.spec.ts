import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedfulldetailsComponent } from './featuredfulldetails.component';

describe('FeaturedfulldetailsComponent', () => {
  let component: FeaturedfulldetailsComponent;
  let fixture: ComponentFixture<FeaturedfulldetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FeaturedfulldetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FeaturedfulldetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
